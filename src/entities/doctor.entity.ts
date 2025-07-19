import { Entity, PrimaryColumn, Column, OneToOne, OneToMany, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Slot } from './slot.entity';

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

    @OneToMany(() => Slot, (slot) => slot.doctor)
    slots: Slot[];
}