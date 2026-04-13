import { Query } from "@/application/types";
import { OwnerData } from "@slices/owner/entities/OwnerEntity";
import { UpdateOwnerRepository } from "@slices/owner/repositories";

export type UpdateOwner = (
  query: Query,
  data: OwnerData
) => Promise<OwnerData | null>;
export type UpdateOwnerSignature = (
  updateOwnerRepository: UpdateOwnerRepository
) => UpdateOwner;

export const updateOwner: UpdateOwnerSignature =
  (updateOwnerRepository: UpdateOwnerRepository): UpdateOwner =>
  async (query, data) => {
    const owner = await updateOwnerRepository.updateOwner(query, data);
    return owner;
  };
