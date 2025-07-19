import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Doctor } from 'src/entities/doctor.entity';
import { AddSlotDto } from 'src/auth/dto/add-slot.dto';
import { Slot } from 'src/entities/slot.entity';
import { Repository } from 'typeorm';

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
            throw new ConflictException('This slot already exits');
        }

        if (dto.mode === 'stream' && dto.maxBookings !== 1) {
            throw new BadRequestException('Stream mode only allows maxBookings = 1 ( patient per slot)');
        }

        const slot = this.slotRepository.create({
            ...dto,
            doctor,
        });

        const saved = await this.slotRepository.save(slot);
        const { date, startTime, endTime, mode, maxBookings } = saved;
        return { date, startTime, endTime, mode, maxBookings };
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

}

