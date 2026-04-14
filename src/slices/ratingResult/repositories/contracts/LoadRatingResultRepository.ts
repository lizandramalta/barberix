import { Query } from "@/application/types";
import { RatingResultData } from "@slices/ratingResult/entities/RatingResultEntity";

export interface LoadRatingResultRepository {
  loadRatingResult: (query: Query) => Promise<RatingResultData | null>;
}
