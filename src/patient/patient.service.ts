import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from 'src/entities/patient.entity';
import { Appointment, AppointmentStatus } from 'src/entities/appointment.entity';
import { toAppointmentResponse } from 'src/utils/appointment-response.util';
import { User } from 'src/entities/user.entity';

@Injectable()
export class PatientService {
    constructor(
        @InjectRepository(Patient) private patientRepository: Repository<Patient>,
        @InjectRepository(Appointment) private appointmentRepo: Repository<Appointment>,
        @InjectRepository(User) private userRepository: Repository<User>
    ) { }


    async getPatientProfile(userId: number) {
        const patient = await this.patientRepository.findOne({
            where: { id: userId },
        });

        if (!patient) {
            throw new NotFoundException(`Patient profile not found`);
        }

        return {
            id: patient.id,
            name: patient.name,
            age: patient.age,
            gender: patient.gender,
            weight: patient.weight,
        };
    }

    async getAppointments(userId: number) {
        const patient = await this.patientRepository.findOne({
            where: { user: { id: userId } },
        });
        if (!patient) throw new NotFoundException('Patient not found');

        const appointments = await this.appointmentRepo.find({
            where: { patient: { id: patient.id }, status: AppointmentStatus.BOOKED },
            relations: ['patient', 'doctor', 'slot', 'slot.availability'],
            order: { createdAt: 'DESC' },
        });
        return appointments.map(toAppointmentResponse);
    }
}
