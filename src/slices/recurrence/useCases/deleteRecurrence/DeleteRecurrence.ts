import { Query } from "@/application/types";
import { RecurrenceData } from "@slices/recurrence/entities/RecurrenceEntity";
import { DeleteRecurrenceRepository } from "@slices/recurrence/repositories";

export type DeleteRecurrence = (query: Query) => Promise<RecurrenceData | null>;
export type DeleteRecurrenceSignature = (
  deleteRecurrenceRepository: DeleteRecurrenceRepository
) => DeleteRecurrence;

export const deleteRecurrence: DeleteRecurrenceSignature =
  (deleteRecurrenceRepository: DeleteRecurrenceRepository): DeleteRecurrence =>
  async (query) => {
    const recurrence = await deleteRecurrenceRepository.deleteRecurrence(query);
    return recurrence;
  };
