import { RideData } from "@slices/ride/entities/RideEntity";

export interface AddRideRepository {
  addRide: (rideData: RideData) => Promise<RideData | null>;
}
