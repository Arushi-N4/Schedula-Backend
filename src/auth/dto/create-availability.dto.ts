export class CreateAvailabilityDto {
    date?: string;
    weekday?: string;
    session: string;
    consultingStartTime: string;
    consultingEndTime: string;
    mode: 'stream' | 'wave';
}
