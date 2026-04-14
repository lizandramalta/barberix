import { Query } from "@/application/types";
import { fakeRatingEntity } from "@slices/rating/entities/RatingEntity.spec";
import { DeleteRatingRepository } from "@slices/rating/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteRating, DeleteRating } from "./DeleteRating";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteRating;
  let deleteRatingRepository: MockProxy<DeleteRatingRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteRatingRepository = mock();
    fakeQuery = { fields: { name: "Test Rating", options: {} } };
    deleteRatingRepository.deleteRating.mockResolvedValue(fakeRatingEntity);
  });

  beforeEach(() => {
    testInsance = deleteRating(deleteRatingRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteRating of DeleteRatingRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteRatingRepository.deleteRating).toHaveBeenCalledWith(fakeQuery);
    expect(deleteRatingRepository.deleteRating).toHaveBeenCalledTimes(1);
  });

  it("should return a rating on success", async () => {
    const rating = await testInsance(fakeQuery);
    expect(rating).toEqual(fakeRatingEntity);
  });

  it("should return null if DeleteRatingRepository returns null", async () => {
    deleteRatingRepository.deleteRating.mockResolvedValueOnce(null);
    const rating = await testInsance(fakeQuery);
    expect(rating).toBeNull();
  });

  it("should rethrow if deleteRating of DeleteRatingRepository throws", async () => {
    deleteRatingRepository.deleteRating.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
