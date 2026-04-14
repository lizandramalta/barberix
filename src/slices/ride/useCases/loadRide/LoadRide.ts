import { Query } from "@/application/types";
import { RideData } from "@slices/ride/entities/RideEntity";
import { LoadRideRepository } from "@slices/ride/repositories";

export type LoadRide = (query: Query) => Promise<RideData | null>;
export type LoadRideSignature = (
  loadRideRepository: LoadRideRepository
) => LoadRide;

export const loadRide: LoadRideSignature =
  (loadRideRepository: LoadRideRepository): LoadRide =>
  async (query) => {
    const ride = await loadRideRepository.loadRide(query);
    return ride;
  };
