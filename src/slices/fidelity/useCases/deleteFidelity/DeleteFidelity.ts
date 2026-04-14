import { Query } from "@/application/types";
import { FidelityData } from "@slices/fidelity/entities/FidelityEntity";
import { DeleteFidelityRepository } from "@slices/fidelity/repositories";

export type DeleteFidelity = (query: Query) => Promise<FidelityData | null>;
export type DeleteFidelitySignature = (
  deleteFidelityRepository: DeleteFidelityRepository
) => DeleteFidelity;

export const deleteFidelity: DeleteFidelitySignature =
  (deleteFidelityRepository: DeleteFidelityRepository): DeleteFidelity =>
  async (query) => {
    const fidelity = await deleteFidelityRepository.deleteFidelity(query);
    return fidelity;
  };
