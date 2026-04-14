import { Query } from "@/application/types";
import { RatingResultData } from "@slices/ratingResult/entities/RatingResultEntity";
import { LoadRatingResultRepository } from "@slices/ratingResult/repositories";

export type LoadRatingResult = (query: Query) => Promise<RatingResultData | null>;
export type LoadRatingResultSignature = (
  loadRatingResultRepository: LoadRatingResultRepository
) => LoadRatingResult;

export const loadRatingResult: LoadRatingResultSignature =
  (loadRatingResultRepository: LoadRatingResultRepository): LoadRatingResult =>
  async (query) => {
    const ratingResult = await loadRatingResultRepository.loadRatingResult(query);
    return ratingResult;
  };
