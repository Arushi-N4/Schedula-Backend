import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { Doctor } from './doctor.entity';
import { Patient } from './patient.entity';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ type: 'enum', enum: ['doctor', 'patient'], default: 'patient' })
    role: string;

    @OneToOne(() => Doctor, doctor => doctor.user, { nullable: true })
    doctor: Doctor;

    @OneToOne(() => Patient, patient => patient.user, { nullable: true })
    patient: Patient;
}