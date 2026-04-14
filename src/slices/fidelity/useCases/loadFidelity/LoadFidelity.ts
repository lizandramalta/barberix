import { Query } from "@/application/types";
import { FidelityData } from "@slices/fidelity/entities/FidelityEntity";
import { LoadFidelityRepository } from "@slices/fidelity/repositories";

export type LoadFidelity = (query: Query) => Promise<FidelityData | null>;
export type LoadFidelitySignature = (
  loadFidelityRepository: LoadFidelityRepository
) => LoadFidelity;

export const loadFidelity: LoadFidelitySignature =
  (loadFidelityRepository: LoadFidelityRepository): LoadFidelity =>
  async (query) => {
    const fidelity = await loadFidelityRepository.loadFidelity(query);
    return fidelity;
  };
