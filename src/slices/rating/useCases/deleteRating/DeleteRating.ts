import { Query } from "@/application/types";
import { RatingData } from "@slices/rating/entities/RatingEntity";
import { DeleteRatingRepository } from "@slices/rating/repositories";

export type DeleteRating = (query: Query) => Promise<RatingData | null>;
export type DeleteRatingSignature = (
  deleteRatingRepository: DeleteRatingRepository
) => DeleteRating;

export const deleteRating: DeleteRatingSignature =
  (deleteRatingRepository: DeleteRatingRepository): DeleteRating =>
  async (query) => {
    const rating = await deleteRatingRepository.deleteRating(query);
    return rating;
  };
