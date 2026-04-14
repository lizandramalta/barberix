import { Query } from "@/application/types";
import { RatingPaginated } from "@slices/rating/entities/RatingEntity";
import { LoadRatingByPageRepository } from "@slices/rating/repositories";

export type LoadRatingByPage = (query: Query) => Promise<RatingPaginated | null>;
export type LoadRatingByPageSignature = (
  loadRatingByPageRepository: LoadRatingByPageRepository
) => LoadRatingByPage;

export const loadRatingByPage: LoadRatingByPageSignature =
  (loadRatingByPageRepository: LoadRatingByPageRepository): LoadRatingByPage =>
  async (query) => {
    const rating = await loadRatingByPageRepository.loadRatingByPage(query);
    return rating;
  };
