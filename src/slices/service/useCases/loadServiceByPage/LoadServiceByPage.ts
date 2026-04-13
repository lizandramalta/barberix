import { Query } from "@/application/types";
import { ServicePaginated } from "@slices/service/entities/ServiceEntity";
import { LoadServiceByPageRepository } from "@slices/service/repositories";

export type LoadServiceByPage = (query: Query) => Promise<ServicePaginated | null>;
export type LoadServiceByPageSignature = (
  loadServiceByPageRepository: LoadServiceByPageRepository
) => LoadServiceByPage;

export const loadServiceByPage: LoadServiceByPageSignature =
  (loadServiceByPageRepository: LoadServiceByPageRepository): LoadServiceByPage =>
  async (query) => {
    const service = await loadServiceByPageRepository.loadServiceByPage(query);
    return service;
  };
