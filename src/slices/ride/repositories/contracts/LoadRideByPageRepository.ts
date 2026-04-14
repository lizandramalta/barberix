import { Query } from "@/application/types";
import { RidePaginated } from "@slices/ride/entities/RideEntity";

export interface LoadRideByPageRepository {
  loadRideByPage: (query: Query) => Promise<RidePaginated | null>;
}
