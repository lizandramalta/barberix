import { FidelityData } from "@slices/fidelity/entities/FidelityEntity";

export interface AddFidelityRepository {
  addFidelity: (fidelityData: FidelityData) => Promise<FidelityData | null>;
}
