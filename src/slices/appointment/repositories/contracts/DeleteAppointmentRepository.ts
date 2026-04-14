import { Query } from "@/application/types";
import { AppointmentData } from "@slices/appointment/entities/AppointmentEntity";

export interface DeleteAppointmentRepository {
  deleteAppointment: (query: Query) => Promise<AppointmentData | null>;
}
