import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Doctor } from 'src/entities/doctor.entity';
import { Repository } from 'typeorm';

export class DoctorResponseDto {
    name: string;
}


export class DoctorInfo {
    id: number;
    name: string;
    experience: string;
    specialization: string;
}

@Injectable()
export class DoctorService {
    constructor(
        @InjectRepository(Doctor)
        private doctorRepository: Repository<Doctor>,
    ) { }

    async findAll(): Promise<DoctorResponseDto[]> {
        const doctors = await this.doctorRepository.find();
        return doctors.map((doc) => ({
            name: doc.name
        }));
    }

    async findOne(id: number): Promise<DoctorInfo> {
        const doctor = await this.doctorRepository.findOne({ where: { id } });
        if (!doctor) throw new NotFoundException('Doctor not found');
        return {
            id: doctor.id,
            name: doctor.name,
            specialization: doctor.specialization,
            experience: doctor.experience,
        };
    }
}