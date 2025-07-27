import { IsNotEmpty, IsEnum, IsInt, Min, IsDateString, IsOptional } from 'class-validator';

export enum SlotMode {
    WAVE = 'wave',
    STREAM = 'stream',
}

export class AddSlotDto {
    @IsOptional()
    @IsDateString()
    date?: string;

    @IsNotEmpty()
    startTime: string;

    @IsNotEmpty()
    endTime: string;

    @IsEnum(SlotMode)
    mode: SlotMode;

    @IsInt()
    @IsOptional()
    @Min(1)
    maxBookings: number;
}
