import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Slot } from '../entities/slot.entity';
import { Repository } from 'typeorm';

export class SlotResponseDto {
    slotid: number;
    date: string;
    startTime: string;
    endTime: string;
    mode: 'wave' | 'stream';
    maxBookings: number;
}


@Injectable()
export class SlotService {
    constructor(
        @InjectRepository(Slot)
        private slotRepo: Repository<Slot>,
    ) { }

    async getSlotsForDoctor(doctorId: number): Promise<SlotResponseDto[]> {
        const slots = await this.slotRepo.find({
            where: { doctor: { id: doctorId } },
        });
        return slots.map((slot) => ({
            slotid: slot.id,
            date: slot.date!,
            startTime: slot.startTime,
            endTime: slot.endTime,
            mode: slot.mode,
            maxBookings: slot.maxBookings ?? 0,
        }));
    }
}