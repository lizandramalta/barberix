import { Query } from "@/application/types";
import { ClientData } from "@slices/client/entities/ClientEntity";

export interface DeleteClientRepository {
  deleteClient: (query: Query) => Promise<ClientData | null>;
}
