import { RatingData, RatingEntity } from "@slices/rating/entities/RatingEntity";
import { AddRatingRepository } from "@slices/rating/repositories";

export type AddRating = (data: RatingData) => Promise<RatingData | null>;
export type AddRatingSignature = (
  addRatingRepository: AddRatingRepository
) => AddRating;

export const addRating: AddRatingSignature =
  (addRatingRepository: AddRatingRepository): AddRating =>
  async (data) => {
    const rating = await addRatingRepository.addRating(new RatingEntity(data));
    return rating;
  };
