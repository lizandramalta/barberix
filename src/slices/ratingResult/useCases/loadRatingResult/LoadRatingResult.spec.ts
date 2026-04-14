import { Query } from "@/application/types";
import { fakeRatingResultEntity } from "@slices/ratingResult/entities/RatingResultEntity.spec";
import { LoadRatingResultRepository } from "@slices/ratingResult/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRatingResult, LoadRatingResult } from "./LoadRatingResult";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRatingResult;
  let loadRatingResultRepository: MockProxy<LoadRatingResultRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRatingResultRepository = mock();
    fakeQuery = { fields: { name: "Test RatingResult", options: {} } };
    loadRatingResultRepository.loadRatingResult.mockResolvedValue(fakeRatingResultEntity);
  });

  beforeEach(() => {
    testInsance = loadRatingResult(loadRatingResultRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRatingResult of LoadRatingResultRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRatingResultRepository.loadRatingResult).toHaveBeenCalledWith(fakeQuery);
    expect(loadRatingResultRepository.loadRatingResult).toHaveBeenCalledTimes(1);
  });

  it("should return a ratingResult on success", async () => {
    const ratingResult = await testInsance(fakeQuery);
    expect(ratingResult).toEqual(fakeRatingResultEntity);
  });

  it("should return null if LoadRatingResultRepository returns null", async () => {
    loadRatingResultRepository.loadRatingResult.mockResolvedValueOnce(null);
    const ratingResult = await testInsance(fakeQuery);
    expect(ratingResult).toBeNull();
  });

  it("should rethrow if loadRatingResult of LoadRatingResultRepository throws", async () => {
    loadRatingResultRepository.loadRatingResult.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
