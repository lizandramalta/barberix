import { ServiceData } from "@slices/service/entities/ServiceEntity";

export interface AddServiceRepository {
  addService: (serviceData: ServiceData) => Promise<ServiceData | null>;
}
