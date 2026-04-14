import { Query } from "@/application/types";
import { RecurrenceData } from "@slices/recurrence/entities/RecurrenceEntity";
import { LoadRecurrenceRepository } from "@slices/recurrence/repositories";

export type LoadRecurrence = (query: Query) => Promise<RecurrenceData | null>;
export type LoadRecurrenceSignature = (
  loadRecurrenceRepository: LoadRecurrenceRepository
) => LoadRecurrence;

export const loadRecurrence: LoadRecurrenceSignature =
  (loadRecurrenceRepository: LoadRecurrenceRepository): LoadRecurrence =>
  async (query) => {
    const recurrence = await loadRecurrenceRepository.loadRecurrence(query);
    return recurrence;
  };
