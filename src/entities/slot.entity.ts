import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Doctor } from './doctor.entity';
import { Availability } from './availability.entity';

@Entity()
export class Slot {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    startTime: string;

    @Column()
    endTime: string;

    @Column({ nullable: true })
    maxBookings?: number;

    @Column({ default: true })
    isActive: boolean;

    @ManyToOne(() => Doctor, (doctor) => doctor.slots)
    doctor: Doctor;

    @ManyToOne(() => Availability, availability => availability.slots, { onDelete: 'CASCADE' })
    availability: Availability;
}
