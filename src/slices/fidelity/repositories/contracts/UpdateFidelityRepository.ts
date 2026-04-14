import { Query } from "@/application/types";
import { FidelityData } from "@slices/fidelity/entities/FidelityEntity";

export interface UpdateFidelityRepository {
  updateFidelity: (query: Query, data: FidelityData) => Promise<FidelityData | null>;
}
