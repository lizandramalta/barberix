import { Query } from "@/application/types";
import { FidelityPaginated } from "@slices/fidelity/entities/FidelityEntity";
import { LoadFidelityByPageRepository } from "@slices/fidelity/repositories";

export type LoadFidelityByPage = (query: Query) => Promise<FidelityPaginated | null>;
export type LoadFidelityByPageSignature = (
  loadFidelityByPageRepository: LoadFidelityByPageRepository
) => LoadFidelityByPage;

export const loadFidelityByPage: LoadFidelityByPageSignature =
  (loadFidelityByPageRepository: LoadFidelityByPageRepository): LoadFidelityByPage =>
  async (query) => {
    const fidelity = await loadFidelityByPageRepository.loadFidelityByPage(query);
    return fidelity;
  };
