import { Controller, Post, Get, Body, UnauthorizedException, UseGuards, Request } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { AuthService } from 'src/auth/auth.service'
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard';



@Controller('api/auth')
export class AuthController {
    constructor(private authService: AuthService) { }
    @Post('patient/register')
    registerPatient(@Body() dto: CreatePatientDto) {
        return this.authService.registerPatient(dto);
    }

    @Post('doctor/register')
    registerDoctor(@Body() dto: CreateDoctorDto) {
        return this.authService.registerDoctor(dto);
    }

    @Post('login')
    async login(@Body() dto: LoginDto) {
        const user = await this.authService.validateUser(dto.email, dto.password);
        if (!user) throw new UnauthorizedException();
        return this.authService.login(user);
    }

    @UseGuards(JwtAuthGuard)
    @Get('profile')
    getProfile(@Request() req) {
        return req.user;
    }
}






