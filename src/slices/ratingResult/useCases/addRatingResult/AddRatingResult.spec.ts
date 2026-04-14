import { AddRatingResultRepository } from "@/slices/ratingResult/repositories";
import { RatingResultEntity } from "@slices/ratingResult/entities/RatingResultEntity";
import { fakeRatingResultEntity } from "@slices/ratingResult/entities/RatingResultEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addRatingResult, AddRatingResult } from "./AddRatingResult";

describe("Test", () => {
  let testInsance: AddRatingResult;
  let addRatingResultRepository: MockProxy<AddRatingResultRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addRatingResultRepository = mock();
    addRatingResultRepository.addRatingResult.mockResolvedValue(fakeRatingResultEntity);
  });

  beforeEach(() => {
    testInsance = addRatingResult(addRatingResultRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addRatingResult of AddRatingResultRepository with correct values", async () => {
    const ratingResult = { ...fakeRatingResultEntity, _id: undefined };

    await testInsance(ratingResult);
    expect(addRatingResultRepository.addRatingResult).toHaveBeenCalledWith(
      new RatingResultEntity(ratingResult)
    );
    expect(addRatingResultRepository.addRatingResult).toHaveBeenCalledTimes(1);
  });

  it("should return a ratingResult on success", async () => {
    const ratingResult = await testInsance(fakeRatingResultEntity);
    expect(ratingResult).toEqual(fakeRatingResultEntity);
  });

  it("should return null if AddRatingResultRepository returns null", async () => {
    addRatingResultRepository.addRatingResult.mockResolvedValueOnce(null);
    const ratingResult = await testInsance(fakeRatingResultEntity);
    expect(ratingResult).toBeNull();
  });

  it("should rethrow if addRatingResult of AddRatingResultRepository throws", async () => {
    addRatingResultRepository.addRatingResult.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeRatingResultEntity)).rejects.toThrow("Test error");
  });
});
