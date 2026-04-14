import { Query } from "@/application/types";
import { RideData } from "@slices/ride/entities/RideEntity";
import { UpdateRideRepository } from "@slices/ride/repositories";

export type UpdateRide = (
  query: Query,
  data: RideData
) => Promise<RideData | null>;
export type UpdateRideSignature = (
  updateRideRepository: UpdateRideRepository
) => UpdateRide;

export const updateRide: UpdateRideSignature =
  (updateRideRepository: UpdateRideRepository): UpdateRide =>
  async (query, data) => {
    const ride = await updateRideRepository.updateRide(query, data);
    return ride;
  };
