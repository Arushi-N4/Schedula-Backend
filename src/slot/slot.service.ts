import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Slot } from '../entities/slot.entity';
import { Availability } from 'src/entities/availability.entity';
import { Repository } from 'typeorm';
import { formatToAmPm } from 'src/utils/time-format.util';

@Injectable()
export class SlotService {
    constructor(
        @InjectRepository(Slot) private slotRepo: Repository<Slot>,
        @InjectRepository(Availability) private availabilityRepository: Repository<Availability>
    ) { }

    async getSlotsForAvailability(doctorId: number, availabilityId: number) {
        const availability = await this.availabilityRepository.findOne({
            where: { id: availabilityId, doctor: { id: doctorId }, isActive: true },
            relations: ['slots'],
        });

        if (!availability) {
            throw new NotFoundException('Availability not found for this doctor');
        }

        const activeSlots = availability.slots.filter(slot => slot.isActive);

        return activeSlots.map(slot => ({
            slot_id: slot.id,
            startTime: formatToAmPm(slot.startTime),
            endTime: formatToAmPm(slot.endTime),
            maxBookings: slot.maxBookings,
        }));
    }
}