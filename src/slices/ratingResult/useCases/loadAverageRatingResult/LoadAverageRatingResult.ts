import { Query } from "@/application/types";
import { RatingResultAverage } from "@slices/ratingResult/entities/RatingResultEntity";
import { LoadAverageRatingResultRepository } from "@slices/ratingResult/repositories";

export type LoadAverageRatingResult = (
  query: Query
) => Promise<RatingResultAverage | null>;
export type LoadAverageRatingResultSignature = (
  loadAverageRatingResultRepository: LoadAverageRatingResultRepository
) => LoadAverageRatingResult;

export const loadAverageRatingResult: LoadAverageRatingResultSignature =
  (
    loadAverageRatingResultRepository: LoadAverageRatingResultRepository
  ): LoadAverageRatingResult =>
  async (query) => {
    const ratingResult =
      await loadAverageRatingResultRepository.loadAverageRatingResult(query);
    return ratingResult;
  };
