import { Query } from "@/application/types";
import { RideData } from "@slices/ride/entities/RideEntity";

export interface DeleteRideRepository {
  deleteRide: (query: Query) => Promise<RideData | null>;
}
