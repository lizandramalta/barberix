import { Query } from "@/application/types";
import { RecurrenceData } from "@slices/recurrence/entities/RecurrenceEntity";

export interface DeleteRecurrenceRepository {
  deleteRecurrence: (query: Query) => Promise<RecurrenceData | null>;
}
