import { Query } from "@/application/types";
import { AppointmentData } from "@slices/appointment/entities/AppointmentEntity";

export interface UpdateAppointmentRepository {
  updateAppointment: (query: Query, data: AppointmentData) => Promise<AppointmentData | null>;
}
