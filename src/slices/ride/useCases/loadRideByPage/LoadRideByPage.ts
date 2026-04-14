import { Query } from "@/application/types";
import { RidePaginated } from "@slices/ride/entities/RideEntity";
import { LoadRideByPageRepository } from "@slices/ride/repositories";

export type LoadRideByPage = (query: Query) => Promise<RidePaginated | null>;
export type LoadRideByPageSignature = (
  loadRideByPageRepository: LoadRideByPageRepository
) => LoadRideByPage;

export const loadRideByPage: LoadRideByPageSignature =
  (loadRideByPageRepository: LoadRideByPageRepository): LoadRideByPage =>
  async (query) => {
    const ride = await loadRideByPageRepository.loadRideByPage(query);
    return ride;
  };
