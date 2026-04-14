import { RecurrenceData } from "@slices/recurrence/entities/RecurrenceEntity";

export interface AddRecurrenceRepository {
  addRecurrence: (recurrenceData: RecurrenceData) => Promise<RecurrenceData | null>;
}
