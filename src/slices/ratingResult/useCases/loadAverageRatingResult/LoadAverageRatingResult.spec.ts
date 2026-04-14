import { Query } from "@/application/types";
import { fakeRatingResultAverage } from "@slices/ratingResult/entities/RatingResultEntity.spec";
import { LoadAverageRatingResultRepository } from "@slices/ratingResult/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import {
  loadAverageRatingResult,
  LoadAverageRatingResult,
} from "./LoadAverageRatingResult";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadAverageRatingResult;
  let loadAverageRatingResultRepository: MockProxy<LoadAverageRatingResultRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadAverageRatingResultRepository = mock();
    fakeQuery = { fields: { name: "Test RatingResult", options: {} } };
    loadAverageRatingResultRepository.loadAverageRatingResult.mockResolvedValue(
      fakeRatingResultAverage
    );
  });

  beforeEach(() => {
    testInsance = loadAverageRatingResult(loadAverageRatingResultRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadAverageRatingResult of LoadAverageRatingResultRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadAverageRatingResultRepository.loadAverageRatingResult).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(
      loadAverageRatingResultRepository.loadAverageRatingResult
    ).toHaveBeenCalledTimes(1);
  });

  it("should return a ratingResult on success", async () => {
    const ratingResult = await testInsance(fakeQuery);
    expect(ratingResult).toEqual(fakeRatingResultAverage);
  });

  it("should return null if LoadAverageRatingResultRepository returns null", async () => {
    loadAverageRatingResultRepository.loadAverageRatingResult.mockResolvedValueOnce(null);
    const ratingResult = await testInsance(fakeQuery);
    expect(ratingResult).toBeNull();
  });

  it("should rethrow if loadAverageRatingResult of LoadAverageRatingResultRepository throws", async () => {
    loadAverageRatingResultRepository.loadAverageRatingResult.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
