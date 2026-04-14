import { FidelityData, FidelityEntity } from "@slices/fidelity/entities/FidelityEntity";
import { AddFidelityRepository } from "@slices/fidelity/repositories";

export type AddFidelity = (data: FidelityData) => Promise<FidelityData | null>;
export type AddFidelitySignature = (
  addFidelityRepository: AddFidelityRepository
) => AddFidelity;

export const addFidelity: AddFidelitySignature =
  (addFidelityRepository: AddFidelityRepository): AddFidelity =>
  async (data) => {
    const fidelity = await addFidelityRepository.addFidelity(new FidelityEntity(data));
    return fidelity;
  };
