import { RideData, RideEntity } from "@slices/ride/entities/RideEntity";
import { AddRideRepository } from "@slices/ride/repositories";

export type AddRide = (data: RideData) => Promise<RideData | null>;
export type AddRideSignature = (
  addRideRepository: AddRideRepository
) => AddRide;

export const addRide: AddRideSignature =
  (addRideRepository: AddRideRepository): AddRide =>
  async (data) => {
    const ride = await addRideRepository.addRide(new RideEntity(data));
    return ride;
  };
