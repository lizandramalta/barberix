import { Query } from "@/application/types";
import { fakeRatingResultPaginated } from "@slices/ratingResult/entities/RatingResultEntity.spec";
import { LoadRatingResultByPageRepository } from "@slices/ratingResult/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRatingResultByPage, LoadRatingResultByPage } from "./LoadRatingResultByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRatingResultByPage;
  let loadRatingResultByPageRepository: MockProxy<LoadRatingResultByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRatingResultByPageRepository = mock();
    fakeQuery = { fields: { name: "Test RatingResult", options: {} } };
    loadRatingResultByPageRepository.loadRatingResultByPage.mockResolvedValue(
      fakeRatingResultPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadRatingResultByPage(loadRatingResultByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRatingResultByPage of LoadRatingResultByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRatingResultByPageRepository.loadRatingResultByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadRatingResultByPageRepository.loadRatingResultByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a ratingResult on success", async () => {
    const ratingResult = await testInsance(fakeQuery);
    expect(ratingResult).toEqual(fakeRatingResultPaginated);
  });

  it("should return null if LoadRatingResultByPageRepository returns null", async () => {
    loadRatingResultByPageRepository.loadRatingResultByPage.mockResolvedValueOnce(null);
    const ratingResult = await testInsance(fakeQuery);
    expect(ratingResult).toBeNull();
  });

  it("should rethrow if loadRatingResultByPage of LoadRatingResultByPageRepository throws", async () => {
    loadRatingResultByPageRepository.loadRatingResultByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
