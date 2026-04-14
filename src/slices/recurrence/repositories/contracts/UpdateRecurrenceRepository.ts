import { Query } from "@/application/types";
import { RecurrenceData } from "@slices/recurrence/entities/RecurrenceEntity";

export interface UpdateRecurrenceRepository {
  updateRecurrence: (query: Query, data: RecurrenceData) => Promise<RecurrenceData | null>;
}
