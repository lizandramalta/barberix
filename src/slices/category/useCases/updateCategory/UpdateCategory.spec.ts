import { Query } from "@/application/types";
import { fakeCategoryEntity } from "@slices/category/entities/CategoryEntity.spec";
import { UpdateCategoryRepository } from "@slices/category/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateCategory, UpdateCategory } from "./UpdateCategory";
import { CategoryData } from "../../entities/CategoryEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: CategoryData;
  let testInsance: UpdateCategory;
  let updateCategoryRepository: MockProxy<UpdateCategoryRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateCategoryRepository = mock();
    fakeQuery = { fields: { name: "Test Category", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Category",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateCategoryRepository.updateCategory.mockResolvedValue(fakeCategoryEntity);
  });

  beforeEach(() => {
    testInsance = updateCategory(updateCategoryRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateCategory of UpdateCategoryRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateCategoryRepository.updateCategory).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateCategoryRepository.updateCategory).toHaveBeenCalledTimes(1);
  });

  it("should return a category on success", async () => {
    const category = await testInsance(fakeQuery, fakeEntity);
    expect(category).toEqual(fakeCategoryEntity);
  });

  it("should return null if UpdateCategoryRepository returns null", async () => {
    updateCategoryRepository.updateCategory.mockResolvedValueOnce(null);
    const category = await testInsance(fakeQuery, fakeEntity);
    expect(category).toBeNull();
  });

  it("should rethrow if updateCategory of UpdateCategoryRepository throws", async () => {
    updateCategoryRepository.updateCategory.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
