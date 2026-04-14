import { Query } from "@/application/types";
import { RideData } from "@slices/ride/entities/RideEntity";
import { DeleteRideRepository } from "@slices/ride/repositories";

export type DeleteRide = (query: Query) => Promise<RideData | null>;
export type DeleteRideSignature = (
  deleteRideRepository: DeleteRideRepository
) => DeleteRide;

export const deleteRide: DeleteRideSignature =
  (deleteRideRepository: DeleteRideRepository): DeleteRide =>
  async (query) => {
    const ride = await deleteRideRepository.deleteRide(query);
    return ride;
  };
