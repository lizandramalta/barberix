import { RecurrenceData, RecurrenceEntity } from "@slices/recurrence/entities/RecurrenceEntity";
import { AddRecurrenceRepository } from "@slices/recurrence/repositories";

export type AddRecurrence = (data: RecurrenceData) => Promise<RecurrenceData | null>;
export type AddRecurrenceSignature = (
  addRecurrenceRepository: AddRecurrenceRepository
) => AddRecurrence;

export const addRecurrence: AddRecurrenceSignature =
  (addRecurrenceRepository: AddRecurrenceRepository): AddRecurrence =>
  async (data) => {
    const recurrence = await addRecurrenceRepository.addRecurrence(new RecurrenceEntity(data));
    return recurrence;
  };
