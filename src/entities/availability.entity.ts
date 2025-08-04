import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Doctor } from './doctor.entity';
import { Slot } from './slot.entity';

@Entity()
export class Availability {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true })
    date?: string;

    @Column({ nullable: true })
    weekday?: string;

    @Column()
    session: string;

    @Column()
    consultingStartTime: string;

    @Column()
    consultingEndTime: string;

    @Column()
    mode: 'stream' | 'wave';

    @Column({ default: true })
    isActive: boolean;

    @ManyToOne(() => Doctor, doctor => doctor.availabilities)
    doctor: Doctor;

    @OneToMany(() => Slot, slot => slot.availability, { cascade: true, onDelete: 'CASCADE' })
    slots: Slot[];
}
