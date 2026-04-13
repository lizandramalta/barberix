import { Query } from "@/application/types";
import { ClientData } from "@slices/client/entities/ClientEntity";

export interface UpdateClientRepository {
  updateClient: (query: Query, data: ClientData) => Promise<ClientData | null>;
}
