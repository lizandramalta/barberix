import { Query } from "@/application/types";
import { RatingData } from "@slices/rating/entities/RatingEntity";

export interface LoadRatingRepository {
  loadRating: (query: Query) => Promise<RatingData | null>;
}
