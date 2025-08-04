export class AppointmentResponseDto {
    appointment_id: number;
    patientName: string;
    doctorId: number;
    doctorName: string;
    slotId: number;
    slotTime: string;
    reportingTime: string;
    availability: string;
    session: string;
    reason: string;
    createdAt: string;
}
