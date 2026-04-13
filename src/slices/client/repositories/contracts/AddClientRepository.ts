import { ClientData } from "@slices/client/entities/ClientEntity";

export interface AddClientRepository {
  addClient: (clientData: ClientData) => Promise<ClientData | null>;
}
