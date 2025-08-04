import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from 'src/entities/patient.entity';
import { PatientService } from './patient.service';
import { PatientController } from './patient.controller';
import { Appointment } from 'src/entities/appointment.entity';
import { User } from 'src/entities/user.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Patient, Appointment, User])],
    controllers: [PatientController],
    providers: [PatientService],
})
export class PatientModule { }
