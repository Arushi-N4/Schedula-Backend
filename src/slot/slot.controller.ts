
import { Controller, Get, Param } from '@nestjs/common';
import { SlotService } from './slot.service';

@Controller('api/doctors/:id/slots')
export class SlotController {
    constructor(private readonly slotService: SlotService) { }

    @Get()
    getDoctorSlots(@Param('id') id: string) {
        return this.slotService.getSlotsForDoctor(+id);
    }
}
