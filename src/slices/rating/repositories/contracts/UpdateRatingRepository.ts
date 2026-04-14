import { Query } from "@/application/types";
import { RatingData } from "@slices/rating/entities/RatingEntity";

export interface UpdateRatingRepository {
  updateRating: (query: Query, data: RatingData) => Promise<RatingData | null>;
}
