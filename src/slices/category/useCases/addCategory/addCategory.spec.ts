import { AddCategoryRepository } from "@/slices/category/repositories";
import { CategoryEntity } from "@slices/category/entities/CategoryEntity";
import { fakeCategoryEntity } from "@slices/category/entities/CategoryEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addCategory, AddCategory } from "./addCategory";

describe("Test", () => {
  let testInsance: AddCategory;
  let addCategoryRepository: MockProxy<AddCategoryRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addCategoryRepository = mock();
    addCategoryRepository.addCategory.mockResolvedValue(fakeCategoryEntity);
  });

  beforeEach(() => {
    testInsance = addCategory(addCategoryRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addCategory of AddCategoryRepository with correct values", async () => {
    const category = { ...fakeCategoryEntity, _id: undefined };

    await testInsance(category);
    expect(addCategoryRepository.addCategory).toHaveBeenCalledWith(
      new CategoryEntity(category)
    );
    expect(addCategoryRepository.addCategory).toHaveBeenCalledTimes(1);
  });

  it("should return a category on success", async () => {
    const category = await testInsance(fakeCategoryEntity);
    expect(category).toEqual(fakeCategoryEntity);
  });

  it("should return null if AddCategoryRepository returns null", async () => {
    addCategoryRepository.addCategory.mockResolvedValueOnce(null);
    const category = await testInsance(fakeCategoryEntity);
    expect(category).toBeNull();
  });

  it("should rethrow if addCategory of AddCategoryRepository throws", async () => {
    addCategoryRepository.addCategory.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeCategoryEntity)).rejects.toThrow("Test error");
  });
});
