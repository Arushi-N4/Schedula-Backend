import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Doctor } from './doctor.entity';

@Entity()
export class Slot {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    date: string;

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
}
