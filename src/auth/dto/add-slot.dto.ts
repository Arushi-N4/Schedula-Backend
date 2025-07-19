import {
    IsDateString,
    IsEnum,
    IsInt,
    IsNotEmpty,
    Min,
    Validate,
    ValidatorConstraint,
    ValidatorConstraintInterface,
    ValidationArguments,
} from 'class-validator';

export enum SlotMode {
    WAVE = 'wave',
    STREAM = 'stream',
}

@ValidatorConstraint({ name: 'StreamMaxBookingConstraint', async: false })
export class StreamMaxBookingConstraint implements ValidatorConstraintInterface {
    validate(maxBookings: number, args: ValidationArguments) {
        const dto = args.object as AddSlotDto;
        if (dto.mode === SlotMode.STREAM) {
            return maxBookings === 1;
        }
        return true;
    }

    defaultMessage(args: ValidationArguments) {
        return 'Stream mode only allows maxBookings = 1';
    }
}

export class AddSlotDto {
    @IsNotEmpty()
    @IsDateString()
    date: string;

    @IsNotEmpty()
    startTime: string;

    @IsNotEmpty()
    endTime: string;

    @IsEnum(SlotMode)
    mode: SlotMode;

    @IsInt()
    @Min(1)
    @Validate(StreamMaxBookingConstraint)
    maxBookings: number;
}
