import { AddRatingRepository } from "@/slices/rating/repositories";
import { RatingEntity } from "@slices/rating/entities/RatingEntity";
import { fakeRatingEntity } from "@slices/rating/entities/RatingEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addRating, AddRating } from "./AddRating";

describe("Test", () => {
  let testInsance: AddRating;
  let addRatingRepository: MockProxy<AddRatingRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addRatingRepository = mock();
    addRatingRepository.addRating.mockResolvedValue(fakeRatingEntity);
  });

  beforeEach(() => {
    testInsance = addRating(addRatingRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addRating of AddRatingRepository with correct values", async () => {
    const rating = { ...fakeRatingEntity, _id: undefined };

    await testInsance(rating);
    expect(addRatingRepository.addRating).toHaveBeenCalledWith(
      new RatingEntity(rating)
    );
    expect(addRatingRepository.addRating).toHaveBeenCalledTimes(1);
  });

  it("should return a rating on success", async () => {
    const rating = await testInsance(fakeRatingEntity);
    expect(rating).toEqual(fakeRatingEntity);
  });

  it("should return null if AddRatingRepository returns null", async () => {
    addRatingRepository.addRating.mockResolvedValueOnce(null);
    const rating = await testInsance(fakeRatingEntity);
    expect(rating).toBeNull();
  });

  it("should rethrow if addRating of AddRatingRepository throws", async () => {
    addRatingRepository.addRating.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeRatingEntity)).rejects.toThrow("Test error");
  });
});
