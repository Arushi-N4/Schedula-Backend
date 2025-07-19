import { Module } from "@nestjs/common";
import { SlotController } from "./slot.controller";
import { Slot } from "src/entities/slot.entity";
import { SlotService } from "./slot.service";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
    imports: [TypeOrmModule.forFeature([Slot])],
    controllers: [SlotController],
    providers: [SlotService],
})
export class SlotModule { }