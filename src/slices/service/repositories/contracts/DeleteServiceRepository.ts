import { Query } from "@/application/types";
import { ServiceData } from "@slices/service/entities/ServiceEntity";

export interface DeleteServiceRepository {
  deleteService: (query: Query) => Promise<ServiceData | null>;
}
