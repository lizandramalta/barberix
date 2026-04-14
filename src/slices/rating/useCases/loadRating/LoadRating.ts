import { Query } from "@/application/types";
import { RatingData } from "@slices/rating/entities/RatingEntity";
import { LoadRatingRepository } from "@slices/rating/repositories";

export type LoadRating = (query: Query) => Promise<RatingData | null>;
export type LoadRatingSignature = (
  loadRatingRepository: LoadRatingRepository
) => LoadRating;

export const loadRating: LoadRatingSignature =
  (loadRatingRepository: LoadRatingRepository): LoadRating =>
  async (query) => {
    const rating = await loadRatingRepository.loadRating(query);
    return rating;
  };
