import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

@Entity()
export class Doctor {
    @PrimaryColumn()
    id: number;

    @Column()
    name: string;

    @Column({})
    experience: string;

    @Column()
    specialization: string;

    @OneToOne(() => User)
    @JoinColumn({ name: 'id' })
    user: User;
}