import { Query } from "@/application/types";
import { OwnerPaginated } from "@slices/owner/entities/OwnerEntity";
import { LoadOwnerByPageRepository } from "@slices/owner/repositories";

export type LoadOwnerByPage = (query: Query) => Promise<OwnerPaginated | null>;
export type LoadOwnerByPageSignature = (
  loadOwnerByPageRepository: LoadOwnerByPageRepository
) => LoadOwnerByPage;

export const loadOwnerByPage: LoadOwnerByPageSignature =
  (loadOwnerByPageRepository: LoadOwnerByPageRepository): LoadOwnerByPage =>
  async (query) => {
    const owner = await loadOwnerByPageRepository.loadOwnerByPage(query);
    return owner;
  };
