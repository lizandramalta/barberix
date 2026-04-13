import { Query } from "@/application/types";
import { ClientData } from "@slices/client/entities/ClientEntity";
import { LoadClientRepository } from "@slices/client/repositories";

export type LoadClient = (query: Query) => Promise<ClientData | null>;
export type LoadClientSignature = (
  loadClientRepository: LoadClientRepository
) => LoadClient;

export const loadClient: LoadClientSignature =
  (loadClientRepository: LoadClientRepository): LoadClient =>
  async (query) => {
    const client = await loadClientRepository.loadClient(query);
    return client;
  };
