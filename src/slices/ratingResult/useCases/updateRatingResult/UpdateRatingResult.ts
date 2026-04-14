import { Query } from "@/application/types";
import { RatingResultData } from "@slices/ratingResult/entities/RatingResultEntity";
import { UpdateRatingResultRepository } from "@slices/ratingResult/repositories";

export type UpdateRatingResult = (
  query: Query,
  data: RatingResultData
) => Promise<RatingResultData | null>;
export type UpdateRatingResultSignature = (
  updateRatingResultRepository: UpdateRatingResultRepository
) => UpdateRatingResult;

export const updateRatingResult: UpdateRatingResultSignature =
  (updateRatingResultRepository: UpdateRatingResultRepository): UpdateRatingResult =>
  async (query, data) => {
    const ratingResult = await updateRatingResultRepository.updateRatingResult(query, data);
    return ratingResult;
  };
