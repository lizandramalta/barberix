import { Query } from "@/application/types";
import { ClientData } from "@slices/client/entities/ClientEntity";
import { DeleteClientRepository } from "@slices/client/repositories";

export type DeleteClient = (query: Query) => Promise<ClientData | null>;
export type DeleteClientSignature = (
  deleteClientRepository: DeleteClientRepository
) => DeleteClient;

export const deleteClient: DeleteClientSignature =
  (deleteClientRepository: DeleteClientRepository): DeleteClient =>
  async (query) => {
    const client = await deleteClientRepository.deleteClient(query);
    return client;
  };
