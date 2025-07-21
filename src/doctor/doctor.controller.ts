import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { DoctorService } from './doctor.service';

@Controller('api/doctors')
export class DoctorController {
    constructor(private doctorService: DoctorService) { }

    @Get()
    async getAllDoctors() {
        return this.doctorService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.doctorService.findOne(id);
    }
}
