import { Query } from "@/application/types";
import { ClientData } from "@slices/client/entities/ClientEntity";
import { UpdateClientRepository } from "@slices/client/repositories";

export type UpdateClient = (
  query: Query,
  data: ClientData
) => Promise<ClientData | null>;
export type UpdateClientSignature = (
  updateClientRepository: UpdateClientRepository
) => UpdateClient;

export const updateClient: UpdateClientSignature =
  (updateClientRepository: UpdateClientRepository): UpdateClient =>
  async (query, data) => {
    const client = await updateClientRepository.updateClient(query, data);
    return client;
  };
