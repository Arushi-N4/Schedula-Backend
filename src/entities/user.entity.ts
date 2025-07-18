import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { Doctor } from './doctor.entity';
import { Patient } from './patient.entity';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true })
    name: string;

    @Column({ unique: true })
    email: string;

    @Column()
    password: string;

    @Column({ type: 'enum', enum: ['doctor', 'patient'], default: 'patient' })
    role: string;

    @OneToOne(() => Patient, (patient) => patient.user, { cascade: true, eager: true })
    patient: Patient;

    @OneToOne(() => Doctor, (doctor) => doctor.user, { cascade: true, eager: true })
    doctor: Doctor;
}