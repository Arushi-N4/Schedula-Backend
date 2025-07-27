import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Doctor } from 'src/entities/doctor.entity';
import { DoctorService } from './doctor.service';
import { DoctorController } from './doctor.controller';
import { Slot } from 'src/entities/slot.entity';
import { Availability } from 'src/entities/availability.entity';

@Module({
    imports: [TypeOrmModule.forFeature([Doctor, Slot, Availability])],
    controllers: [DoctorController],
    providers: [DoctorService],
    exports: [DoctorService],
})
export class DoctorModule { }
