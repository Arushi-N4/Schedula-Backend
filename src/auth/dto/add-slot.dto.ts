import { IsNotEmpty, IsEnum, IsInt, Min, IsDateString, IsOptional, Matches } from 'class-validator';

export enum SlotMode {
    WAVE = 'wave',
    STREAM = 'stream',
}

export class AddSlotDto {
    @IsOptional()
    @IsDateString()
    date?: string;

    @IsNotEmpty()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: 'startTime must be in HH:mm format' })
    startTime: string;

    @IsNotEmpty()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: 'endTime must be in HH:mm format' })
    endTime: string;

    @IsEnum(SlotMode)
    mode: SlotMode;

    @IsInt()
    @IsOptional()
    @Min(1)
    maxBookings: number;
}
