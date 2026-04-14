import { AppointmentData } from "@slices/appointment/entities/AppointmentEntity";

export interface AddAppointmentRepository {
  addAppointment: (appointmentData: AppointmentData) => Promise<AppointmentData | null>;
}
