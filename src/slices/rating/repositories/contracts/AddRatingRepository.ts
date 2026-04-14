import { RatingData } from "@slices/rating/entities/RatingEntity";

export interface AddRatingRepository {
  addRating: (ratingData: RatingData) => Promise<RatingData | null>;
}
