import { Query } from "@/application/types";
import { ServiceData } from "@slices/service/entities/ServiceEntity";
import { DeleteServiceRepository } from "@slices/service/repositories";

export type DeleteService = (query: Query) => Promise<ServiceData | null>;
export type DeleteServiceSignature = (
  deleteServiceRepository: DeleteServiceRepository
) => DeleteService;

export const deleteService: DeleteServiceSignature =
  (deleteServiceRepository: DeleteServiceRepository): DeleteService =>
  async (query) => {
    const service = await deleteServiceRepository.deleteService(query);
    return service;
  };
