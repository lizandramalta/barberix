import { RatingResultData } from "@slices/ratingResult/entities/RatingResultEntity";

export interface AddRatingResultRepository {
  addRatingResult: (ratingResultData: RatingResultData) => Promise<RatingResultData | null>;
}
