import { Query } from "@/application/types";
import { fakeRatingResultEntity } from "@slices/ratingResult/entities/RatingResultEntity.spec";
import { UpdateRatingResultRepository } from "@slices/ratingResult/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateRatingResult, UpdateRatingResult } from "./UpdateRatingResult";
import { RatingResultData } from "../../entities/RatingResultEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: RatingResultData;
  let testInsance: UpdateRatingResult;
  let updateRatingResultRepository: MockProxy<UpdateRatingResultRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateRatingResultRepository = mock();
    fakeQuery = { fields: { name: "Test RatingResult", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test RatingResult",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateRatingResultRepository.updateRatingResult.mockResolvedValue(fakeRatingResultEntity);
  });

  beforeEach(() => {
    testInsance = updateRatingResult(updateRatingResultRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateRatingResult of UpdateRatingResultRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateRatingResultRepository.updateRatingResult).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateRatingResultRepository.updateRatingResult).toHaveBeenCalledTimes(1);
  });

  it("should return a ratingResult on success", async () => {
    const ratingResult = await testInsance(fakeQuery, fakeEntity);
    expect(ratingResult).toEqual(fakeRatingResultEntity);
  });

  it("should return null if UpdateRatingResultRepository returns null", async () => {
    updateRatingResultRepository.updateRatingResult.mockResolvedValueOnce(null);
    const ratingResult = await testInsance(fakeQuery, fakeEntity);
    expect(ratingResult).toBeNull();
  });

  it("should rethrow if updateRatingResult of UpdateRatingResultRepository throws", async () => {
    updateRatingResultRepository.updateRatingResult.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
