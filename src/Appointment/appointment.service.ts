import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Appointment } from 'src/entities/appointment.entity';
import { Slot } from 'src/entities/slot.entity';
import { Doctor } from 'src/entities/doctor.entity';
import { Patient } from 'src/entities/patient.entity';
import { CreateAppointmentDto } from 'src/auth/dto/create-appointment.dto';
import { toAppointmentResponse } from 'src/utils/appointment-response.util';
import * as moment from 'moment';

@Injectable()
export class AppointmentService {
    constructor(
        @InjectRepository(Appointment) private appointmentRepo: Repository<Appointment>,
        @InjectRepository(Slot) private slotRepo: Repository<Slot>,
        @InjectRepository(Doctor) private doctorRepo: Repository<Doctor>,
        @InjectRepository(Patient) private patientRepo: Repository<Patient>,
    ) { }

    async bookAppointment(userId: number, dto: CreateAppointmentDto) {
        const doctor = await this.doctorRepo.findOne({ where: { id: dto.doctorId } });
        if (!doctor) throw new NotFoundException('Doctor not found');

        const patient = await this.patientRepo.findOne({ where: { user: { id: userId } }, relations: ['user'] });
        if (!patient) throw new NotFoundException('Patient not found');

        const slot = await this.slotRepo.findOne({ where: { id: dto.slotId }, relations: ['availability', 'appointments'] });
        if (!slot) throw new NotFoundException('Slot not found');
        if (!slot.isActive) throw new BadRequestException('Slot is disabled');

        const existingPatientBooking = await this.appointmentRepo.findOne({
            where: { slot: { id: slot.id }, patient: { id: patient.id } },
        });
        if (existingPatientBooking) {
            throw new ConflictException('You already have an appointment for this slot');
        }

        const mode = slot.availability.mode;


        if (mode === 'stream') {
            const existing = await this.appointmentRepo.findOne({ where: { slot: { id: slot.id } } });
            if (existing) throw new ConflictException('Slot already booked');
        }


        let reportingStartTime = slot.startTime;
        let reportingEndTime = slot.endTime;

        if (mode === 'wave') {
            if (slot.maxBookings == null) throw new BadRequestException('Wave slots must have maxBookings set');

            const count = await this.appointmentRepo.count({ where: { slot: { id: slot.id } } });
            if (count >= slot.maxBookings) throw new ConflictException('Slot fully booked');


            const slotDuration = moment(slot.endTime, 'HH:mm').diff(moment(slot.startTime, 'HH:mm'), 'minutes');
            const subSlotDuration = Math.floor(slotDuration / slot.maxBookings);
            const startMoment = moment(slot.startTime, 'HH:mm').add(count * subSlotDuration, 'minutes');
            const endMoment = startMoment.clone().add(subSlotDuration, 'minutes');

            reportingStartTime = startMoment.format('HH:mm');
            reportingEndTime = endMoment.format('HH:mm');
        }

        const appointment = this.appointmentRepo.create({
            doctor,
            patient,
            slot,
            reason: dto.reason,
            reportingStartTime,
            reportingEndTime,
        });
        const saved = await this.appointmentRepo.save(appointment);

        const fullAppointment = await this.appointmentRepo.findOne({
            where: { id: saved.id },
            relations: ['patient', 'doctor', 'slot', 'slot.availability'],
        });

        return toAppointmentResponse(fullAppointment);
    }
}