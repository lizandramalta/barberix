import { Query } from "@/application/types";
import { RequestData } from "@slices/request/entities/RequestEntity";
import { UpdateRequestRepository } from "@slices/request/repositories";

export type UpdateRequest = (
  query: Query,
  data: RequestData
) => Promise<RequestData | null>;
export type UpdateRequestSignature = (
  updateRequestRepository: UpdateRequestRepository
) => UpdateRequest;

export const updateRequest: UpdateRequestSignature =
  (updateRequestRepository: UpdateRequestRepository): UpdateRequest =>
  async (query, data) => {
    const request = await updateRequestRepository.updateRequest(query, data);
    return request;
  };
