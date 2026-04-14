import { Query } from "@/application/types";
import { RecurrenceData } from "@slices/recurrence/entities/RecurrenceEntity";

export interface LoadRecurrenceRepository {
  loadRecurrence: (query: Query) => Promise<RecurrenceData | null>;
}
