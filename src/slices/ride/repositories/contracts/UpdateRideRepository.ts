import { Query } from "@/application/types";
import { RideData } from "@slices/ride/entities/RideEntity";

export interface UpdateRideRepository {
  updateRide: (query: Query, data: RideData) => Promise<RideData | null>;
}
