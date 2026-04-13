import { OwnerData } from "@slices/owner/entities/OwnerEntity";

export interface AddOwnerRepository {
  addOwner: (ownerData: OwnerData) => Promise<OwnerData | null>;
}
