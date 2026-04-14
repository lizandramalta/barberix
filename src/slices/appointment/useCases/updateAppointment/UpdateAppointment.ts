import { Query } from "@/application/types";
import { AppointmentData } from "@slices/appointment/entities/AppointmentEntity";
import { UpdateAppointmentRepository } from "@slices/appointment/repositories";

export type UpdateAppointment = (
  query: Query,
  data: AppointmentData
) => Promise<AppointmentData | null>;
export type UpdateAppointmentSignature = (
  updateAppointmentRepository: UpdateAppointmentRepository
) => UpdateAppointment;

export const updateAppointment: UpdateAppointmentSignature =
  (updateAppointmentRepository: UpdateAppointmentRepository): UpdateAppointment =>
  async (query, data) => {
    const appointment = await updateAppointmentRepository.updateAppointment(query, data);
    return appointment;
  };
