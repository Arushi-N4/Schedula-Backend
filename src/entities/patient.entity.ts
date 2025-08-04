import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from './user.entity';
import { Appointment } from './appointment.entity';

export enum Gender {
    MALE = 'male',
    FEMALE = 'female',
    OTHER = 'other',
}

@Entity()
export class Patient {
    @PrimaryColumn()
    id: number;

    @Column()
    name: string;

    @Column({
        type: 'enum',
        enum: Gender,
    })
    gender: Gender;

    @Column({ type: 'int', nullable: true })
    age: number;

    @Column({ type: 'int', nullable: true })
    weight: number;

    @OneToOne(() => User)
    @JoinColumn({ name: 'id' })
    user: User;

    @OneToMany(() => Appointment, (appointment) => appointment.patient)
    appointments: Appointment[];
}