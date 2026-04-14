import { AppointmentData, AppointmentEntity } from "@slices/appointment/entities/AppointmentEntity";
import { AddAppointmentRepository } from "@slices/appointment/repositories";

export type AddAppointment = (data: AppointmentData) => Promise<AppointmentData | null>;
export type AddAppointmentSignature = (
  addAppointmentRepository: AddAppointmentRepository
) => AddAppointment;

export const addAppointment: AddAppointmentSignature =
  (addAppointmentRepository: AddAppointmentRepository): AddAppointment =>
  async (data) => {
    const appointment = await addAppointmentRepository.addAppointment(new AppointmentEntity(data));
    return appointment;
  };
