import { Query } from "@/application/types";
import { ClientData } from "@slices/client/entities/ClientEntity";

export interface LoadClientRepository {
  loadClient: (query: Query) => Promise<ClientData | null>;
}
