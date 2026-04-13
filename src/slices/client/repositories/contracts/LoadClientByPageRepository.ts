import { Query } from "@/application/types";
import { ClientPaginated } from "@slices/client/entities/ClientEntity";

export interface LoadClientByPageRepository {
  loadClientByPage: (query: Query) => Promise<ClientPaginated | null>;
}
