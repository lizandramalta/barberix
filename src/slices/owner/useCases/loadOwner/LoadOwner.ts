import { Query } from "@/application/types";
import { OwnerData } from "@slices/owner/entities/OwnerEntity";
import { LoadOwnerRepository } from "@slices/owner/repositories";

export type LoadOwner = (query: Query) => Promise<OwnerData | null>;
export type LoadOwnerSignature = (
  loadOwnerRepository: LoadOwnerRepository
) => LoadOwner;

export const loadOwner: LoadOwnerSignature =
  (loadOwnerRepository: LoadOwnerRepository): LoadOwner =>
  async (query) => {
    const owner = await loadOwnerRepository.loadOwner(query);
    return owner;
  };
