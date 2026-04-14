import { Query } from "@/application/types";
import { RequestPaginated } from "@slices/request/entities/RequestEntity";
import { LoadRequestByPageRepository } from "@slices/request/repositories";

export type LoadRequestByPage = (query: Query) => Promise<RequestPaginated | null>;
export type LoadRequestByPageSignature = (
  loadRequestByPageRepository: LoadRequestByPageRepository
) => LoadRequestByPage;

export const loadRequestByPage: LoadRequestByPageSignature =
  (loadRequestByPageRepository: LoadRequestByPageRepository): LoadRequestByPage =>
  async (query) => {
    const request = await loadRequestByPageRepository.loadRequestByPage(query);
    return request;
  };
