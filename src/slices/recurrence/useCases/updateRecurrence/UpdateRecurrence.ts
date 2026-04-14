import { Query } from "@/application/types";
import { RecurrenceData } from "@slices/recurrence/entities/RecurrenceEntity";
import { UpdateRecurrenceRepository } from "@slices/recurrence/repositories";

export type UpdateRecurrence = (
  query: Query,
  data: RecurrenceData
) => Promise<RecurrenceData | null>;
export type UpdateRecurrenceSignature = (
  updateRecurrenceRepository: UpdateRecurrenceRepository
) => UpdateRecurrence;

export const updateRecurrence: UpdateRecurrenceSignature =
  (updateRecurrenceRepository: UpdateRecurrenceRepository): UpdateRecurrence =>
  async (query, data) => {
    const recurrence = await updateRecurrenceRepository.updateRecurrence(query, data);
    return recurrence;
  };
