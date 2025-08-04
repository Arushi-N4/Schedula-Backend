import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { User } from './src/entities/user.entity';
import { Doctor } from './src/entities/doctor.entity';
import { Patient } from './src/entities/patient.entity';
import { Slot } from './src/entities/slot.entity';
import { Availability } from './src/entities/availability.entity';
import { Appointment } from './src/entities/appointment.entity';

dotenv.config();

export default new DataSource({
    type: 'postgres',
    host: process.env.DB_HOST,
    port: +process.env.DB_PORT!,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
    entities: [User, Doctor, Patient, Slot, Availability, Appointment],
    migrations: ['src/migrations/*.ts'],
});
