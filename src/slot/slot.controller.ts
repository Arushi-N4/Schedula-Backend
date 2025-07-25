
import { Controller, Get, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { SlotService } from './slot.service';


@Controller('api/doctors')
export class SlotController {
    constructor(private readonly slotService: SlotService) { }

    @Get(':id/availability/:availabilityId/slots')
    async getSlotsForAvailability(
        @Param('id', ParseIntPipe) id: number,
        @Param('availabilityId', ParseIntPipe) availabilityId: number
    ) {
        return this.slotService.getSlotsForAvailability(id, availabilityId);
    }
}
