import { RequestData } from "@slices/request/entities/RequestEntity";

export interface AddRequestRepository {
  addRequest: (requestData: RequestData) => Promise<RequestData | null>;
}
