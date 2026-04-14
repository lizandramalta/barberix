import { Query } from "@/application/types";
import { RatingResultPaginated } from "@slices/ratingResult/entities/RatingResultEntity";
import { LoadRatingResultByPageRepository } from "@slices/ratingResult/repositories";

export type LoadRatingResultByPage = (query: Query) => Promise<RatingResultPaginated | null>;
export type LoadRatingResultByPageSignature = (
  loadRatingResultByPageRepository: LoadRatingResultByPageRepository
) => LoadRatingResultByPage;

export const loadRatingResultByPage: LoadRatingResultByPageSignature =
  (loadRatingResultByPageRepository: LoadRatingResultByPageRepository): LoadRatingResultByPage =>
  async (query) => {
    const ratingResult = await loadRatingResultByPageRepository.loadRatingResultByPage(query);
    return ratingResult;
  };
