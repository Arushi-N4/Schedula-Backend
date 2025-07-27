export class CreateWaveSlotsDto {
    availabilityId: number;
    slots: {
        startTime: string;
        endTime: string;
        maxBookings: number;
    }[];
}
