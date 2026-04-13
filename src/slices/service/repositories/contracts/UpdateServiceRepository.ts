import { Query } from "@/application/types";
import { ServiceData } from "@slices/service/entities/ServiceEntity";

export interface UpdateServiceRepository {
  updateService: (query: Query, data: ServiceData) => Promise<ServiceData | null>;
}
