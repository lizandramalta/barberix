import { Query } from "@/application/types";
import { RatingResultData } from "@slices/ratingResult/entities/RatingResultEntity";
import { DeleteRatingResultRepository } from "@slices/ratingResult/repositories";

export type DeleteRatingResult = (query: Query) => Promise<RatingResultData | null>;
export type DeleteRatingResultSignature = (
  deleteRatingResultRepository: DeleteRatingResultRepository
) => DeleteRatingResult;

export const deleteRatingResult: DeleteRatingResultSignature =
  (deleteRatingResultRepository: DeleteRatingResultRepository): DeleteRatingResult =>
  async (query) => {
    const ratingResult = await deleteRatingResultRepository.deleteRatingResult(query);
    return ratingResult;
  };
