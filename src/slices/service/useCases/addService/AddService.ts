import { ServiceData, ServiceEntity } from "@slices/service/entities/ServiceEntity";
import { AddServiceRepository } from "@slices/service/repositories";

export type AddService = (data: ServiceData) => Promise<ServiceData | null>;
export type AddServiceSignature = (
  addServiceRepository: AddServiceRepository
) => AddService;

export const addService: AddServiceSignature =
  (addServiceRepository: AddServiceRepository): AddService =>
  async (data) => {
    const service = await addServiceRepository.addService(new ServiceEntity(data));
    return service;
  };
