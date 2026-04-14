import { Query } from "@/application/types";
import { fakeRatingEntity } from "@slices/rating/entities/RatingEntity.spec";
import { LoadRatingRepository } from "@slices/rating/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRating, LoadRating } from "./LoadRating";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRating;
  let loadRatingRepository: MockProxy<LoadRatingRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRatingRepository = mock();
    fakeQuery = { fields: { name: "Test Rating", options: {} } };
    loadRatingRepository.loadRating.mockResolvedValue(fakeRatingEntity);
  });

  beforeEach(() => {
    testInsance = loadRating(loadRatingRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRating of LoadRatingRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRatingRepository.loadRating).toHaveBeenCalledWith(fakeQuery);
    expect(loadRatingRepository.loadRating).toHaveBeenCalledTimes(1);
  });

  it("should return a rating on success", async () => {
    const rating = await testInsance(fakeQuery);
    expect(rating).toEqual(fakeRatingEntity);
  });

  it("should return null if LoadRatingRepository returns null", async () => {
    loadRatingRepository.loadRating.mockResolvedValueOnce(null);
    const rating = await testInsance(fakeQuery);
    expect(rating).toBeNull();
  });

  it("should rethrow if loadRating of LoadRatingRepository throws", async () => {
    loadRatingRepository.loadRating.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
