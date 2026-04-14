import { Query } from "@/application/types";
import { fakeRatingResultEntity } from "@slices/ratingResult/entities/RatingResultEntity.spec";
import { DeleteRatingResultRepository } from "@slices/ratingResult/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteRatingResult, DeleteRatingResult } from "./DeleteRatingResult";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteRatingResult;
  let deleteRatingResultRepository: MockProxy<DeleteRatingResultRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteRatingResultRepository = mock();
    fakeQuery = { fields: { name: "Test RatingResult", options: {} } };
    deleteRatingResultRepository.deleteRatingResult.mockResolvedValue(fakeRatingResultEntity);
  });

  beforeEach(() => {
    testInsance = deleteRatingResult(deleteRatingResultRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteRatingResult of DeleteRatingResultRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteRatingResultRepository.deleteRatingResult).toHaveBeenCalledWith(fakeQuery);
    expect(deleteRatingResultRepository.deleteRatingResult).toHaveBeenCalledTimes(1);
  });

  it("should return a ratingResult on success", async () => {
    const ratingResult = await testInsance(fakeQuery);
    expect(ratingResult).toEqual(fakeRatingResultEntity);
  });

  it("should return null if DeleteRatingResultRepository returns null", async () => {
    deleteRatingResultRepository.deleteRatingResult.mockResolvedValueOnce(null);
    const ratingResult = await testInsance(fakeQuery);
    expect(ratingResult).toBeNull();
  });

  it("should rethrow if deleteRatingResult of DeleteRatingResultRepository throws", async () => {
    deleteRatingResultRepository.deleteRatingResult.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
