import { Query } from "@/application/types";
import { ServiceData } from "@slices/service/entities/ServiceEntity";
import { LoadServiceRepository } from "@slices/service/repositories";

export type LoadService = (query: Query) => Promise<ServiceData | null>;
export type LoadServiceSignature = (
  loadServiceRepository: LoadServiceRepository
) => LoadService;

export const loadService: LoadServiceSignature =
  (loadServiceRepository: LoadServiceRepository): LoadService =>
  async (query) => {
    const service = await loadServiceRepository.loadService(query);
    return service;
  };
