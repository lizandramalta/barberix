import { Query } from "@/application/types";
import { OwnerData } from "@slices/owner/entities/OwnerEntity";

export interface DeleteOwnerRepository {
  deleteOwner: (query: Query) => Promise<OwnerData | null>;
}
