import { Query } from "@/application/types";
import { ClientPaginated } from "@slices/client/entities/ClientEntity";
import { LoadClientByPageRepository } from "@slices/client/repositories";

export type LoadClientByPage = (query: Query) => Promise<ClientPaginated | null>;
export type LoadClientByPageSignature = (
  loadClientByPageRepository: LoadClientByPageRepository
) => LoadClientByPage;

export const loadClientByPage: LoadClientByPageSignature =
  (loadClientByPageRepository: LoadClientByPageRepository): LoadClientByPage =>
  async (query) => {
    const client = await loadClientByPageRepository.loadClientByPage(query);
    return client;
  };
