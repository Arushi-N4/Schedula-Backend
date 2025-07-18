import { Injectable, ConflictException } from '@nestjs/common';
import { CreateUserDto } from 'src/auth/dto/create-user.dto'
import { User } from 'src/entities/user.entity';
import { Doctor } from 'src/entities/doctor.entity';
import { Gender } from 'src/entities/patient.entity';
import { Patient } from 'src/entities/patient.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User) private readonly userRepository: Repository<User>,
        @InjectRepository(Patient) private readonly patientRepository: Repository<Patient>,
        @InjectRepository(Doctor) private readonly doctorRepository: Repository<Doctor>,
    ) { }

    async findByEmail(email: string) {
        return this.userRepository.findOne({ where: { email }, relations: ['doctor', 'patient'] });
    }

    async createPatient(data: CreateUserDto, patientData: Partial<Patient>) {
        const existing = await this.userRepository.findOne({ where: { email: data.email } });
        if (existing) {
            throw new ConflictException('This email already exists');
        }

        const user = this.userRepository.create({ ...data, role: 'patient' });
        const savedUser = await this.userRepository.save(user);

        const patient = this.patientRepository.create({
            ...patientData,
            user: savedUser,
        });
        await this.patientRepository.save(patient);

        return savedUser;
    }

    async createDoctor(data: CreateUserDto, doctorData: Partial<Doctor>) {
        const existing = await this.userRepository.findOne({ where: { email: data.email } });
        if (existing) {
            throw new ConflictException('This email already exists');
        }
        const user = this.userRepository.create({ ...data, role: 'doctor' });
        const savedUser = await this.userRepository.save(user);
        const doctor = this.doctorRepository.create({
            ...doctorData,
            id: savedUser.id,
            user: savedUser,
        });
        await this.doctorRepository.save(doctor);
        return savedUser;
    }
}
