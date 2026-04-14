import { RatingResultData, RatingResultEntity } from "@slices/ratingResult/entities/RatingResultEntity";
import { AddRatingResultRepository } from "@slices/ratingResult/repositories";

export type AddRatingResult = (data: RatingResultData) => Promise<RatingResultData | null>;
export type AddRatingResultSignature = (
  addRatingResultRepository: AddRatingResultRepository
) => AddRatingResult;

export const addRatingResult: AddRatingResultSignature =
  (addRatingResultRepository: AddRatingResultRepository): AddRatingResult =>
  async (data) => {
    const ratingResult = await addRatingResultRepository.addRatingResult(new RatingResultEntity(data));
    return ratingResult;
  };
