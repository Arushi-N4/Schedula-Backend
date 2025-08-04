import { AppointmentResponseDto } from 'src/auth/dto/appointment-response.dto';
import { formatToAmPm } from './time-format.util';

export function toAppointmentResponse(appointment): AppointmentResponseDto {
    const availability = appointment.slot.availability;
    let availabilityDisplay = '';
    if (availability.date && availability.weekday) {
        availabilityDisplay = `${availability.weekday} (${availability.date})`;
    } else if (availability.date) {
        availabilityDisplay = availability.date;
    } else if (availability.weekday) {
        availabilityDisplay = availability.weekday;
    }

    return {
        appointment_id: appointment.id,
        patientName: appointment.patient.name,
        doctorId: appointment.doctor.id,
        doctorName: appointment.doctor.name,
        slotId: appointment.slot.id,
        slotTime: `${formatToAmPm(appointment.slot.startTime)} - ${formatToAmPm(appointment.slot.endTime)}`,
        reportingTime: `${formatToAmPm(appointment.reportingStartTime)} - ${formatToAmPm(appointment.reportingEndTime)}`,
        availability: availabilityDisplay,
        session: availability.session,
        reason: appointment.reason,
        createdAt: appointment.createdAt,
    };
}
