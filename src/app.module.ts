import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from './entities/user.entity';
import { Doctor } from './entities/doctor.entity';
import { Patient } from './entities/patient.entity';
import { AuthService } from './auth/auth.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { DoctorModule } from './doctor/doctor.module';
import { SlotModule } from './slot/slot.module';
import { Slot } from './entities/slot.entity';
import { Availability } from './entities/availability.entity';
import { PatientModule } from './patient/patient.module';
import { Appointment } from './entities/appointment.entity';
import { AppointmentModule } from './Appointment/appointment.module';


@Module({
  imports: [
    ConfigModule.forRoot(
      {
        isGlobal: true,
      }
    ),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: +config.get('DB_PORT'),
        username: config.get('DB_USERNAME'),
        password: config.get('DB_PASSWORD'),
        database: config.get('DB_DATABASE'),
        entities: [User, Doctor, Patient, Slot, Availability, Appointment],
        synchronize: false,
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UserModule, DoctorModule, SlotModule, PatientModule, AppointmentModule
  ],
  controllers: [AppController],
  providers: [AppService, AuthService],
})
export class AppModule { }
