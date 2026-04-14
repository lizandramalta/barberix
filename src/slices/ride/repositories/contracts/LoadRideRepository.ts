import { Query } from "@/application/types";
import { RideData } from "@slices/ride/entities/RideEntity";

export interface LoadRideRepository {
  loadRide: (query: Query) => Promise<RideData | null>;
}
