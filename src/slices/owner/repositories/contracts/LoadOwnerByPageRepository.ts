import { Query } from "@/application/types";
import { OwnerPaginated } from "@slices/owner/entities/OwnerEntity";

export interface LoadOwnerByPageRepository {
  loadOwnerByPage: (query: Query) => Promise<OwnerPaginated | null>;
}
