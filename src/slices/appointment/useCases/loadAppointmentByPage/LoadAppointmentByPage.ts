import { Query } from "@/application/types";
import { AppointmentPaginated } from "@slices/appointment/entities/AppointmentEntity";
import { LoadAppointmentByPageRepository } from "@slices/appointment/repositories";

export type LoadAppointmentByPage = (query: Query) => Promise<AppointmentPaginated | null>;
export type LoadAppointmentByPageSignature = (
  loadAppointmentByPageRepository: LoadAppointmentByPageRepository
) => LoadAppointmentByPage;

export const loadAppointmentByPage: LoadAppointmentByPageSignature =
  (loadAppointmentByPageRepository: LoadAppointmentByPageRepository): LoadAppointmentByPage =>
  async (query) => {
    const appointment = await loadAppointmentByPageRepository.loadAppointmentByPage(query);
    return appointment;
  };
