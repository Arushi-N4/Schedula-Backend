import { forwardRef, Module } from "@nestjs/common";
import { SlotController } from "./slot.controller";
import { Slot } from "src/entities/slot.entity";
import { SlotService } from "./slot.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Availability } from 'src/entities/availability.entity';
import { DoctorModule } from "src/doctor/doctor.module";

@Module({
    imports: [TypeOrmModule.forFeature([Slot, Availability]), forwardRef(() => DoctorModule)],
    controllers: [SlotController],
    providers: [SlotService],
})
export class SlotModule { }