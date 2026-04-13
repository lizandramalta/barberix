import { Query } from "@/application/types";
import { ServiceData } from "@slices/service/entities/ServiceEntity";
import { UpdateServiceRepository } from "@slices/service/repositories";

export type UpdateService = (
  query: Query,
  data: ServiceData
) => Promise<ServiceData | null>;
export type UpdateServiceSignature = (
  updateServiceRepository: UpdateServiceRepository
) => UpdateService;

export const updateService: UpdateServiceSignature =
  (updateServiceRepository: UpdateServiceRepository): UpdateService =>
  async (query, data) => {
    const service = await updateServiceRepository.updateService(query, data);
    return service;
  };
