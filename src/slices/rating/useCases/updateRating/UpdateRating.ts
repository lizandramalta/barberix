import { Query } from "@/application/types";
import { RatingData } from "@slices/rating/entities/RatingEntity";
import { UpdateRatingRepository } from "@slices/rating/repositories";

export type UpdateRating = (
  query: Query,
  data: RatingData
) => Promise<RatingData | null>;
export type UpdateRatingSignature = (
  updateRatingRepository: UpdateRatingRepository
) => UpdateRating;

export const updateRating: UpdateRatingSignature =
  (updateRatingRepository: UpdateRatingRepository): UpdateRating =>
  async (query, data) => {
    const rating = await updateRatingRepository.updateRating(query, data);
    return rating;
  };
