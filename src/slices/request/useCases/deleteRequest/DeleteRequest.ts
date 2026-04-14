import { Query } from "@/application/types";
import { RequestData } from "@slices/request/entities/RequestEntity";
import { DeleteRequestRepository } from "@slices/request/repositories";

export type DeleteRequest = (query: Query) => Promise<RequestData | null>;
export type DeleteRequestSignature = (
  deleteRequestRepository: DeleteRequestRepository
) => DeleteRequest;

export const deleteRequest: DeleteRequestSignature =
  (deleteRequestRepository: DeleteRequestRepository): DeleteRequest =>
  async (query) => {
    const request = await deleteRequestRepository.deleteRequest(query);
    return request;
  };
