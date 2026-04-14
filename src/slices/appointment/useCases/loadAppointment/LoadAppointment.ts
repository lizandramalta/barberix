import { Query } from "@/application/types";
import { AppointmentData } from "@slices/appointment/entities/AppointmentEntity";
import { LoadAppointmentRepository } from "@slices/appointment/repositories";

export type LoadAppointment = (query: Query) => Promise<AppointmentData | null>;
export type LoadAppointmentSignature = (
  loadAppointmentRepository: LoadAppointmentRepository
) => LoadAppointment;

export const loadAppointment: LoadAppointmentSignature =
  (loadAppointmentRepository: LoadAppointmentRepository): LoadAppointment =>
  async (query) => {
    const appointment = await loadAppointmentRepository.loadAppointment(query);
    return appointment;
  };
