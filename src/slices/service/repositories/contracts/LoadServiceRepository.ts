import { Query } from "@/application/types";
import { ServiceData } from "@slices/service/entities/ServiceEntity";

export interface LoadServiceRepository {
  loadService: (query: Query) => Promise<ServiceData | null>;
}
