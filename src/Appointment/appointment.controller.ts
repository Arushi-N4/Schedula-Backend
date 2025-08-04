import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/auth/roles.decorator';
import { RoleGuard } from 'src/auth/role.guard';
import { CreateAppointmentDto } from 'src/auth/dto/create-appointment.dto';

@Controller('api/appointments')
export class AppointmentController {
    constructor(private readonly appointmentService: AppointmentService) { }

    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('patient')
    @Post()
    async bookAppointment(@Req() req, @Body() dto: CreateAppointmentDto) {
        return this.appointmentService.bookAppointment(req.user.userId, dto);
    }
}
