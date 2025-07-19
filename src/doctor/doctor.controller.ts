import { Controller, Get, Delete, Param, ParseIntPipe, Body, Post, Req, UseGuards, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from 'src/entities/doctor.entity';
import { DoctorService } from './doctor.service';
import { AddSlotDto } from 'src/auth/dto/add-slot.dto';
import { AuthGuard } from '@nestjs/passport';
import { RoleGuard } from 'src/auth/role.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('api/doctors')
export class DoctorController {
    constructor(
        private readonly doctorService: DoctorService,
        @InjectRepository(Doctor)
        private readonly doctorRepository: Repository<Doctor>,
    ) { }

    @Get()
    async getAllDoctors() {
        return this.doctorService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.doctorService.findOne(id);
    }

    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('doctor')
    @Post(':id/slots')
    addSlot(@Param('id') id: number, @Body() dto: AddSlotDto) {
        return this.doctorService.addSlot(id, dto);
    }

    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('doctor')
    @Delete('me/slots/:slotId')
    async deleteOwnSlot(
        @Param('slotId', ParseIntPipe) slotId: number,
        @Req() req: any
    ) {
        const doctorId = req.user.id;
        return this.doctorService.deleteSlot(doctorId, slotId);
    }
}
