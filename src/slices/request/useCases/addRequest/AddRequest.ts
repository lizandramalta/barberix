import { RequestData, RequestEntity } from "@slices/request/entities/RequestEntity";
import { AddRequestRepository } from "@slices/request/repositories";

export type AddRequest = (data: RequestData) => Promise<RequestData | null>;
export type AddRequestSignature = (
  addRequestRepository: AddRequestRepository
) => AddRequest;

export const addRequest: AddRequestSignature =
  (addRequestRepository: AddRequestRepository): AddRequest =>
  async (data) => {
    const request = await addRequestRepository.addRequest(new RequestEntity(data));
    return request;
  };
