import { Controller, Get, Request, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { RoleGuard } from 'src/auth/role.guard';
import { Roles } from 'src/auth/roles.decorator';

@Controller('api/doctor')
export class DoctorController {
    @UseGuards(JwtAuthGuard, RoleGuard)
    @Roles('doctor')
    @Get('dashboard')
    getDoctorDashboard(@Request() req) {
        return `Welcome Doctor ${req.user.email}`;
    }
}
