import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Doctor } from 'src/entities/doctor.entity';
import { AddSlotDto } from 'src/auth/dto/add-slot.dto';
import { Slot } from 'src/entities/slot.entity';
import { Repository } from 'typeorm';
import { Availability } from 'src/entities/availability.entity';
import { CreateAvailabilityDto } from 'src/auth/dto/create-availability.dto';
import { CreateWaveSlotsDto } from 'src/auth/dto/create-wave-slot.dto';

export class DoctorResponseDto {
    name: string;
}
export class DoctorInfo {
    id: number;
    name: string;
    experience: string;
    specialization: string;
}

export class SlotResponseDto {
    date: string;
    startTime: string;
    endTime: string;
    mode: 'stream' | 'wave';
    maxBookings: number;
}
@Injectable()
export class DoctorService {
    constructor(
        @InjectRepository(Doctor) private doctorRepository: Repository<Doctor>,
        @InjectRepository(Slot) private slotRepository: Repository<Slot>,
        @InjectRepository(Availability) private availabilityRepository: Repository<Availability>
    ) { }

    async findAll(): Promise<DoctorResponseDto[]> {
        const doctors = await this.doctorRepository.find();
        return doctors.map((doc) => ({
            name: doc.name
        }));
    }

    async findOne(id: number): Promise<DoctorInfo> {
        const doctor = await this.doctorRepository.findOne({ where: { id } });
        if (!doctor) throw new NotFoundException('Doctor not found');
        return {
            id: doctor.id,
            name: doctor.name,
            specialization: doctor.specialization,
            experience: doctor.experience,
        };
    }

    async addSlot(doctorId: number, dto: AddSlotDto) {
        const doctor = await this.doctorRepository.findOne({ where: { id: doctorId } });
        if (!doctor) throw new NotFoundException('Doctor not found');

        if (dto.mode === 'stream' && dto.maxBookings !== 1) {
            throw new BadRequestException('Stream mode only allows maxBookings = 1 (patient per slot)');
        }

        if (dto.date) {
            const existingSlot = await this.slotRepository.findOne({
                where: {
                    doctor: { id: doctorId },
                    date: dto.date,
                    startTime: dto.startTime,
                    endTime: dto.endTime,
                    mode: dto.mode,
                },
            });

            if (existingSlot) {
                throw new ConflictException('This slot already exists');
            }
        }

        const slot = this.slotRepository.create({
            ...dto,
            doctor,
        });

        const saved = await this.slotRepository.save(slot);
        const { id, date, startTime, endTime, mode, maxBookings } = saved;

        return { id, date, startTime, endTime, mode, maxBookings };
    }



    async findDoctorByUserId(userId: number): Promise<Doctor | null> {
        return await this.doctorRepository.findOne({
            where: { user: { id: userId } },
            relations: ['user'],
        });
    }

    async deleteSlot(doctorId: number, slotId: number) {
        const slot = await this.slotRepository.findOne({
            where: {
                id: slotId,
                doctor: { id: doctorId },
            },
            relations: ['doctor'],
        });
        if (!slot) {
            throw new NotFoundException('Slot not found or does not belong to doctor');
        }
        await this.slotRepository.remove(slot);
        return { message: 'Slot deleted successfully' };
    }

    async createAvailability(doctorId: number, dto: CreateAvailabilityDto) {
        const doctor = await this.doctorRepository.findOne({ where: { id: doctorId } });
        if (!doctor) throw new NotFoundException('Doctor not found');

        if (!dto.date && !dto.weekday) {
            throw new BadRequestException('At least one of date or weekday must be provided');
        }
        const availability = this.availabilityRepository.create({
            ...dto,
            doctor,
        });

        const saved = await this.availabilityRepository.save(availability);

        const {
            id,
            date,
            weekday,
            session,
            mode,
            consultingStartTime,
            consultingEndTime,
        } = saved;

        return {
            id,
            date,
            weekday,
            session,
            mode,
            consultingStartTime,
            consultingEndTime,
        };

    }

    async createSlotsForAvailability(doctorId: number, availabilityId: number, dto: CreateWaveSlotsDto) {
        const availability = await this.availabilityRepository.findOne({
            where: { id: availabilityId, doctor: { id: doctorId } },
            relations: ['doctor'],
        });

        if (!availability) throw new NotFoundException('Availability not found or does not belong to you');

        if (availability.mode !== 'wave') {
            throw new BadRequestException('Only wave mode allows multiple slots');
        }

        if (!dto.slots || !Array.isArray(dto.slots) || dto.slots.length === 0) {
            throw new BadRequestException('Slots must be a non-empty array');
        }


        const slots = dto.slots.map(s =>
            this.slotRepository.create({
                ...s,
                doctor: availability.doctor,
                availability,
                mode: 'wave'
            })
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

        return doctor.availabilities.map((a) => ({
            availabilty_id: a.id,
            date: a.date ?? null,
            weekday: a.weekday ?? null,
            session: a.session,
            consultingStartTime: a.consultingStartTime,
            consultingEndTime: a.consultingEndTime,
        }));
    }

}

