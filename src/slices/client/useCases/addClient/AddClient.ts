import { ClientData, ClientEntity } from "@slices/client/entities/ClientEntity";
import { AddClientRepository } from "@slices/client/repositories";

export type AddClient = (data: ClientData) => Promise<ClientData | null>;
export type AddClientSignature = (
  addClientRepository: AddClientRepository
) => AddClient;

export const addClient: AddClientSignature =
  (addClientRepository: AddClientRepository): AddClient =>
  async (data) => {
    const client = await addClientRepository.addClient(new ClientEntity(data));
    return client;
  };
