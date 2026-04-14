import { Query } from "@/application/types";
import { fakeRatingPaginated } from "@slices/rating/entities/RatingEntity.spec";
import { LoadRatingByPageRepository } from "@slices/rating/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRatingByPage, LoadRatingByPage } from "./LoadRatingByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRatingByPage;
  let loadRatingByPageRepository: MockProxy<LoadRatingByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRatingByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Rating", options: {} } };
    loadRatingByPageRepository.loadRatingByPage.mockResolvedValue(
      fakeRatingPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadRatingByPage(loadRatingByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRatingByPage of LoadRatingByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRatingByPageRepository.loadRatingByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadRatingByPageRepository.loadRatingByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a rating on success", async () => {
    const rating = await testInsance(fakeQuery);
    expect(rating).toEqual(fakeRatingPaginated);
  });

  it("should return null if LoadRatingByPageRepository returns null", async () => {
    loadRatingByPageRepository.loadRatingByPage.mockResolvedValueOnce(null);
    const rating = await testInsance(fakeQuery);
    expect(rating).toBeNull();
  });

  it("should rethrow if loadRatingByPage of LoadRatingByPageRepository throws", async () => {
    loadRatingByPageRepository.loadRatingByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
