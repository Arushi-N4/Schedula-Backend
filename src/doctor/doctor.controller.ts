import { Controller, Get, Delete, Param, ParseIntPipe, Body, Post, Req, Patch, UseGuards, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Doctor } from 'src/entities/doctor.entity';
import { DoctorService } from './doctor.service';
import { AuthGuard } from '@nestjs/passport';
import { RoleGuard } from 'src/auth/role.guard';
import { Roles } from 'src/auth/roles.decorator';
import { CreateAvailabilityDto } from 'src/auth/dto/create-availability.dto';
import { CreateWaveSlotsDto } from 'src/auth/dto/create-wave-slot.dto';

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

    @Get(':id/availabilities')
    async getDoctorAvailability(@Param('id', ParseIntPipe) id: number) {
        return this.doctorService.getAvailabilities(id);
    }

    @Post(':id/availability')
    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('doctor')
    createAvailability(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateAvailabilityDto) {
        return this.doctorService.createAvailability(id, dto);
    }

    @Delete(':doctorId/availability/:availabilityId')
    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('doctor')
    async deleteAvailability(
        @Param('doctorId') doctorId: number,
        @Param('availabilityId') availabilityId: number,
    ) {
        return this.doctorService.deleteAvailability(+doctorId, +availabilityId);
    }

    @Post(':id/availability/:availabilityId/slots')
    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('doctor')
    createWaveSlots(
        @Param('id', ParseIntPipe) id: number,
        @Param('availabilityId', ParseIntPipe) availabilityId: number,
        @Body() dto: CreateWaveSlotsDto
    ) {
        return this.doctorService.createSlotsForAvailability(id, availabilityId, dto);
    }

    @Delete(':id/availability/:availabilityId/slots/:slotId')
    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('doctor')
    async deleteSlot(
        @Param('id') id: number,
        @Param('availabilityId') availabilityId: number,
        @Param('slotId') slotId: number,
    ) {
        return this.doctorService.deleteSlot(+id, +availabilityId, +slotId);
    }

    @Patch(':id/availability/:availabilityId/activestatus')
    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('doctor')
    async setAvailabilityStatus(
        @Param('id', ParseIntPipe) id: number,
        @Param('availabilityId', ParseIntPipe) availabilityId: number,
        @Body('isActive') isActive: boolean,
    ) {
        return this.doctorService.toggleAvailability(id, availabilityId, isActive);
    }

    @Patch(':id/availability/:availabilityId/slots/:slotId/activestatus')
    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('doctor')
    async setSlotStatus(
        @Param('id', ParseIntPipe) id: number,
        @Param('availabilityId', ParseIntPipe) availabilityId: number,
        @Param('slotId', ParseIntPipe) slotId: number,
        @Body('isActive') isActive: boolean,
    ) {
        return this.doctorService.toggleSlot(id, availabilityId, slotId, isActive);
    }

}
