import { Query } from "@/application/types";
import { FidelityData } from "@slices/fidelity/entities/FidelityEntity";
import { UpdateFidelityRepository } from "@slices/fidelity/repositories";

export type UpdateFidelity = (
  query: Query,
  data: FidelityData
) => Promise<FidelityData | null>;
export type UpdateFidelitySignature = (
  updateFidelityRepository: UpdateFidelityRepository
) => UpdateFidelity;

export const updateFidelity: UpdateFidelitySignature =
  (updateFidelityRepository: UpdateFidelityRepository): UpdateFidelity =>
  async (query, data) => {
    const fidelity = await updateFidelityRepository.updateFidelity(query, data);
    return fidelity;
  };
