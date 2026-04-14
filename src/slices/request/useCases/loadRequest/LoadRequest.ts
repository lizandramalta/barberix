import { Query } from "@/application/types";
import { RequestData } from "@slices/request/entities/RequestEntity";
import { LoadRequestRepository } from "@slices/request/repositories";

export type LoadRequest = (query: Query) => Promise<RequestData | null>;
export type LoadRequestSignature = (
  loadRequestRepository: LoadRequestRepository
) => LoadRequest;

export const loadRequest: LoadRequestSignature =
  (loadRequestRepository: LoadRequestRepository): LoadRequest =>
  async (query) => {
    const request = await loadRequestRepository.loadRequest(query);
    return request;
  };
