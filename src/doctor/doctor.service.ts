import { Injectable, NotFoundException, ConflictException, BadRequestException, } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Doctor } from 'src/entities/doctor.entity';
import { Slot } from 'src/entities/slot.entity';
import { Repository, IsNull } from 'typeorm';
import { Availability } from 'src/entities/availability.entity';
import { CreateAvailabilityDto } from 'src/auth/dto/create-availability.dto';
import { CreateWaveSlotsDto } from 'src/auth/dto/create-wave-slot.dto';
import * as moment from 'moment';
import { formatToAmPm } from 'src/utils/time-format.util';

function normalizeTo24Hour(time: string): string {
    const parsed = moment(time.trim(), ['h:mm A', 'hh:mm A', 'HH:mm'], true);
    if (!parsed.isValid()) {
        throw new BadRequestException(`Invalid time format: ${time}`);
    }
    return parsed.format('HH:mm');
}

@Injectable()
export class DoctorService {
    constructor(
        @InjectRepository(Doctor) private doctorRepository: Repository<Doctor>,
        @InjectRepository(Slot) private slotRepository: Repository<Slot>,
        @InjectRepository(Availability)
        private availabilityRepository: Repository<Availability>,
    ) { }

    async findAll() {
        const doctors = await this.doctorRepository.find();
        return doctors.map((doc) => ({
            name: doc.name,
        }));
    }

    async findOne(id: number) {
        const doctor = await this.doctorRepository.findOne({ where: { id } });
        if (!doctor) throw new NotFoundException('Doctor not found');
        return {
            id: doctor.id,
            name: doctor.name,
            specialization: doctor.specialization,
            experience: doctor.experience,
        };
    }

    async findDoctorByUserId(userId: number) {
        return await this.doctorRepository.findOne({
            where: { user: { id: userId } },
            relations: ['user'],
        });
    }

    async createAvailability(doctorId: number, dto: CreateAvailabilityDto) {
        const doctor = await this.doctorRepository.findOne({ where: { id: doctorId } });
        if (!doctor) throw new NotFoundException('Doctor not found');

        if (!dto.date && !dto.weekday) {
            throw new BadRequestException('At least one of date or weekday must be provided');
        }

        const consultingStart = normalizeTo24Hour(dto.consultingStartTime);
        const consultingEnd = normalizeTo24Hour(dto.consultingEndTime);

        if (
            moment(consultingEnd, 'HH:mm').isSameOrBefore(moment(consultingStart, 'HH:mm'))
        ) {
            throw new BadRequestException(
                'Consulting end time must be after start time.',
            );
        }

        const duplicate = await this.availabilityRepository.findOne({
            where: {
                doctor: { id: doctorId },
                date: dto.date ?? IsNull(),
                weekday: dto.weekday ?? IsNull(),
                session: dto.session,
                consultingStartTime: consultingStart,
                consultingEndTime: consultingEnd,
            },
        });

        if (duplicate) {
            throw new ConflictException(
                'This availability already exists for the doctor.',
            );
        }

        const availability = this.availabilityRepository.create({
            ...dto,
            consultingStartTime: consultingStart,
            consultingEndTime: consultingEnd,
            doctor,
        });

        const saved = await this.availabilityRepository.save(availability);

        return {
            id: saved.id,
            date: saved.date,
            weekday: saved.weekday,
            session: saved.session,
            mode: saved.mode,
            consultingStartTime: formatToAmPm(saved.consultingStartTime),
            consultingEndTime: formatToAmPm(saved.consultingEndTime),
        };
    }


    async createSlotsForAvailability(
        doctorId: number,
        availabilityId: number,
        dto: CreateWaveSlotsDto,
    ) {
        const availability = await this.availabilityRepository.findOne({
            where: { id: availabilityId, doctor: { id: doctorId } },
            relations: ['doctor'],
        });

        if (!availability)
            throw new NotFoundException('Availability not found or does not belong to you');

        if (availability.mode !== 'wave') {
            throw new BadRequestException('Only wave mode allows multiple slots');
        }

        if (!dto.slots || !Array.isArray(dto.slots) || dto.slots.length === 0) {
            throw new BadRequestException('Slots must be a non-empty array');
        }

        const consultingStart = moment(availability.consultingStartTime, 'HH:mm');
        const consultingEnd = moment(availability.consultingEndTime, 'HH:mm');

        dto.slots.forEach((s) => {
            const normalizedStart = normalizeTo24Hour(s.startTime);
            const normalizedEnd = normalizeTo24Hour(s.endTime);

            const slotStart = moment(normalizedStart, 'HH:mm');
            const slotEnd = moment(normalizedEnd, 'HH:mm');

            if (!slotStart.isValid() || !slotEnd.isValid()) {
                throw new BadRequestException(`Invalid slot time format: ${s.startTime} - ${s.endTime}`);
            }

            if (slotEnd.isSameOrBefore(slotStart)) {
                throw new BadRequestException(
                    `Slot end time [${formatToAmPm(normalizedEnd)}] must be after start time [${formatToAmPm(normalizedStart)}].`,
                );
            }

            if (slotStart.isBefore(consultingStart) || slotEnd.isAfter(consultingEnd)) {
                throw new BadRequestException(
                    `Slot time [${formatToAmPm(normalizedStart)} - ${formatToAmPm(
                        normalizedEnd,
                    )}] must be within consulting hours [${formatToAmPm(
                        availability.consultingStartTime,
                    )} - ${formatToAmPm(availability.consultingEndTime)}].`,
                );
            }

            s.startTime = normalizedStart;
            s.endTime = normalizedEnd;
        });

        const slots = dto.slots.map((s) =>
            this.slotRepository.create({
                ...s,
                doctor: availability.doctor,
                availability,
            }),
        );

        await this.slotRepository.save(slots);
        return { message: 'Slots created successfully', count: slots.length };
    }

    async getAvailabilities(doctorId: number) {
        const doctor = await this.doctorRepository.findOne({
            where: { id: doctorId },
            relations: ['availabilities'],
        });

        if (!doctor) {
            throw new NotFoundException('Doctor not found');
        }

        const availabilities = await this.availabilityRepository.find({
            where: { doctor: { id: doctorId }, isActive: true }
        });

        return availabilities.map((a) => ({
            availabilty_id: a.id,
            date: a.date ?? null,
            weekday: a.weekday ?? null,
            session: a.session,
            consultingStartTime: formatToAmPm(a.consultingStartTime),
            consultingEndTime: formatToAmPm(a.consultingEndTime),
        }));
    }

    async deleteAvailability(doctorId: number, availabilityId: number) {
        const availability = await this.availabilityRepository.findOne({
            where: { id: availabilityId, doctor: { id: doctorId } },
            relations: ['slots', 'doctor'],
        });
        if (!availability) {
            throw new NotFoundException('Availability not found or does not belong to this doctor');
        }
        await this.availabilityRepository.remove(availability);
        return { message: 'Availability and its slots deleted successfully', availabilityId };
    }

    async deleteSlot(doctorId: number, availabilityId: number, slotId: number) {
        const slot = await this.slotRepository.findOne({
            where: {
                id: slotId,
                availability: { id: availabilityId, doctor: { id: doctorId } }
            },
            relations: ['availability', 'availability.doctor'],
        });
        if (!slot) {
            throw new NotFoundException('Slot not found or does not belong to this doctor');
        }
        await this.slotRepository.remove(slot);
        return { message: 'Slot deleted successfully', slotId };
    }

    async toggleAvailability(doctorId: number, availabilityId: number, enable: boolean) {
        const availability = await this.availabilityRepository.findOne({
            where: { id: availabilityId, doctor: { id: doctorId } },
            relations: ['slots'],
        });
        if (!availability) throw new NotFoundException('Availability not found');

        availability.isActive = enable;
        await this.availabilityRepository.save(availability);
        await this.slotRepository.update(
            { availability: { id: availabilityId } },
            { isActive: enable }
        );
        return { message: `Availability and its slots ${enable ? 'enabled' : 'disabled'} successfully` };
    }

    async toggleSlot(doctorId: number, availabilityId: number, slotId: number, enable: boolean) {
        const slot = await this.slotRepository.findOne({
            where: {
                id: slotId,
                availability: { id: availabilityId, doctor: { id: doctorId } }
            },
            relations: ['availability', 'availability.doctor'],
        });
        if (!slot) {
            throw new NotFoundException('Slot not found for this doctor and availability.');
        }
        slot.isActive = enable;
        await this.slotRepository.save(slot);
        return { message: `Slot ${slot.isActive ? 'enabled' : 'disabled'} successfully` };
    }

}
