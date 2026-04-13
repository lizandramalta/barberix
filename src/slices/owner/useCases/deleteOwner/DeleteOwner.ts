import { Query } from "@/application/types";
import { OwnerData } from "@slices/owner/entities/OwnerEntity";
import { DeleteOwnerRepository } from "@slices/owner/repositories";

export type DeleteOwner = (query: Query) => Promise<OwnerData | null>;
export type DeleteOwnerSignature = (
  deleteOwnerRepository: DeleteOwnerRepository
) => DeleteOwner;

export const deleteOwner: DeleteOwnerSignature =
  (deleteOwnerRepository: DeleteOwnerRepository): DeleteOwner =>
  async (query) => {
    const owner = await deleteOwnerRepository.deleteOwner(query);
    return owner;
  };
