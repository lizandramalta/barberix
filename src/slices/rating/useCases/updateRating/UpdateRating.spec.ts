import { Query } from "@/application/types";
import { fakeRatingEntity } from "@slices/rating/entities/RatingEntity.spec";
import { UpdateRatingRepository } from "@slices/rating/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateRating, UpdateRating } from "./UpdateRating";
import { RatingData } from "../../entities/RatingEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: RatingData;
  let testInsance: UpdateRating;
  let updateRatingRepository: MockProxy<UpdateRatingRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateRatingRepository = mock();
    fakeQuery = { fields: { name: "Test Rating", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Rating",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateRatingRepository.updateRating.mockResolvedValue(fakeRatingEntity);
  });

  beforeEach(() => {
    testInsance = updateRating(updateRatingRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateRating of UpdateRatingRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateRatingRepository.updateRating).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateRatingRepository.updateRating).toHaveBeenCalledTimes(1);
  });

  it("should return a rating on success", async () => {
    const rating = await testInsance(fakeQuery, fakeEntity);
    expect(rating).toEqual(fakeRatingEntity);
  });

  it("should return null if UpdateRatingRepository returns null", async () => {
    updateRatingRepository.updateRating.mockResolvedValueOnce(null);
    const rating = await testInsance(fakeQuery, fakeEntity);
    expect(rating).toBeNull();
  });

  it("should rethrow if updateRating of UpdateRatingRepository throws", async () => {
    updateRatingRepository.updateRating.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
