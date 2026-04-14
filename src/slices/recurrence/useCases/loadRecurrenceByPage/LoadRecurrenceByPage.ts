import { Query } from "@/application/types";
import { RecurrencePaginated } from "@slices/recurrence/entities/RecurrenceEntity";
import { LoadRecurrenceByPageRepository } from "@slices/recurrence/repositories";

export type LoadRecurrenceByPage = (query: Query) => Promise<RecurrencePaginated | null>;
export type LoadRecurrenceByPageSignature = (
  loadRecurrenceByPageRepository: LoadRecurrenceByPageRepository
) => LoadRecurrenceByPage;

export const loadRecurrenceByPage: LoadRecurrenceByPageSignature =
  (loadRecurrenceByPageRepository: LoadRecurrenceByPageRepository): LoadRecurrenceByPage =>
  async (query) => {
    const recurrence = await loadRecurrenceByPageRepository.loadRecurrenceByPage(query);
    return recurrence;
  };
