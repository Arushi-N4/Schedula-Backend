import { Controller, Get, UseGuards, Req } from '@nestjs/common';
import { PatientService } from './patient.service';
import { AuthGuard } from '@nestjs/passport';
import { Roles } from 'src/auth/roles.decorator';
import { RoleGuard } from 'src/auth/role.guard';

@Controller('api/patients')
export class PatientController {
    constructor(private readonly patientService: PatientService) { }

    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('patient')
    @Get('profile')
    async getProfile(@Req() req) {
        return await this.patientService.getPatientProfile(req.user.userId);
    }

    @UseGuards(AuthGuard('jwt'), RoleGuard)
    @Roles('patient')
    @Get('appointments')
    async getAppointments(@Req() req) {
        return this.patientService.getAppointments(req.user.userId);
    }
}
