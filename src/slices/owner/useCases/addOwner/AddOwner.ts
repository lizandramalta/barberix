import { OwnerData, OwnerEntity } from "@slices/owner/entities/OwnerEntity";
import { AddOwnerRepository } from "@slices/owner/repositories";

export type AddOwner = (data: OwnerData) => Promise<OwnerData | null>;
export type AddOwnerSignature = (
  addOwnerRepository: AddOwnerRepository
) => AddOwner;

export const addOwner: AddOwnerSignature =
  (addOwnerRepository: AddOwnerRepository): AddOwner =>
  async (data) => {
    const owner = await addOwnerRepository.addOwner(new OwnerEntity(data));
    return owner;
  };
