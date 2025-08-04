import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Patient } from './patient.entity';
import { Doctor } from './doctor.entity';
import { Slot } from './slot.entity';


export enum AppointmentStatus {
    BOOKED = 'booked',
    CANCELLED = 'cancelled',
}


@Entity()
export class Appointment {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Patient, (patient) => patient.appointments, { eager: true })
    patient: Patient;

    @ManyToOne(() => Doctor, (doctor) => doctor.appointments, { eager: true })
    doctor: Doctor;

    @ManyToOne(() => Slot, (slot) => slot.appointments, { eager: true })
    slot: Slot;

    @Column({ type: 'time', nullable: true })
    reportingStartTime: string;

    @Column({ type: 'time', nullable: true })
    reportingEndTime: string;

    @Column()
    reason: string;

    @Column({ default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @Column({ type: 'enum', enum: AppointmentStatus, default: AppointmentStatus.BOOKED })
    status: AppointmentStatus;
}
