import { IsInt, IsString } from 'class-validator';

export class CreateAppointmentDto {
    @IsInt()
    doctorId: number;

    @IsInt()
    slotId: number;

    @IsString()
    reason: string;
}