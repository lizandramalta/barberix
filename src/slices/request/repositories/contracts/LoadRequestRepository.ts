import { Query } from "@/application/types";
import { RequestData } from "@slices/request/entities/RequestEntity";

export interface LoadRequestRepository {
  loadRequest: (query: Query) => Promise<RequestData | null>;
}
