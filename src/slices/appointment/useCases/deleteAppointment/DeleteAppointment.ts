import { Query } from "@/application/types";
import { AppointmentData } from "@slices/appointment/entities/AppointmentEntity";
import { DeleteAppointmentRepository } from "@slices/appointment/repositories";

export type DeleteAppointment = (query: Query) => Promise<AppointmentData | null>;
export type DeleteAppointmentSignature = (
  deleteAppointmentRepository: DeleteAppointmentRepository
) => DeleteAppointment;

export const deleteAppointment: DeleteAppointmentSignature =
  (deleteAppointmentRepository: DeleteAppointmentRepository): DeleteAppointment =>
  async (query) => {
    const appointment = await deleteAppointmentRepository.deleteAppointment(query);
    return appointment;
  };
