import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto'
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { CreatePatientDto } from './dto/create-patient.dto';
import { Gender } from 'src/entities/patient.entity';
import { User } from 'src/entities/user.entity';
import * as bcrypt from 'bcryptjs';
import { UserService } from 'src/user/user.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private userService: UserService,
        private jwtService: JwtService,
    ) { }

    async validateUser(email: string, pass: string): Promise<User | null> {
        const user = await this.userService.findByEmail(email);
        if (user && await bcrypt.compare(pass, user.password)) return user;
        return null;
    }

    async login(user: User) {
        const payload = { sub: user.id, role: user.role, name: user.name };
        return {
            access_token: this.jwtService.sign(payload),
            message: "Login is successful"
        };
    }
    async registerPatient(dto: CreatePatientDto) {
        const { name, email, password, gender, age, weight } = dto;
        const hashedPassword = await bcrypt.hash(password, 10);

        return this.userService.createPatient(
            { name, email, password: hashedPassword },
            { name, gender, age, weight }
        );
    }

    async registerDoctor(dto: CreateDoctorDto) {
        const { email, password, name, specialization, experience } = dto;
        const hashedPassword = await bcrypt.hash(password, 10);
        return this.userService.createDoctor(
            { email, password: hashedPassword, name },
            { name, specialization, experience });
    }
}

