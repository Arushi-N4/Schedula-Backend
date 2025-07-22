import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Doctor } from './doctor.entity';
import { Availability } from './availability.entity';

@Entity()
export class Slot {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'date', nullable: true })
    date?: string;

    @Column()
    startTime: string;

    @Column()
    endTime: string;

    @Column()
    mode: 'stream' | 'wave';

    @Column({ nullable: true })
    maxBookings?: number;

    @ManyToOne(() => Doctor, (doctor) => doctor.slots)
    doctor: Doctor;

    @ManyToOne(() => Availability, availability => availability.slots, { onDelete: 'CASCADE' })
    availability: Availability;
}
