import { IsEmail, IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Gender } from 'src/entities/patient.entity';

export class CreatePatientDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    password: string;

    @IsEnum(Gender)
    gender: Gender;

    @IsNumber()
    age: number;

    @IsNumber()
    weight: number;
}
