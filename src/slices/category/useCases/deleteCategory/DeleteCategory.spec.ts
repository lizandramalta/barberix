import { Query } from "@/application/types";
import { fakeCategoryEntity } from "@slices/category/entities/CategoryEntity.spec";
import { DeleteCategoryRepository } from "@slices/category/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteCategory, DeleteCategory } from "./DeleteCategory";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteCategory;
  let deleteCategoryRepository: MockProxy<DeleteCategoryRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteCategoryRepository = mock();
    fakeQuery = { fields: { name: "Test Category", options: {} } };
    deleteCategoryRepository.deleteCategory.mockResolvedValue(fakeCategoryEntity);
  });

  beforeEach(() => {
    testInsance = deleteCategory(deleteCategoryRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteCategory of DeleteCategoryRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteCategoryRepository.deleteCategory).toHaveBeenCalledWith(fakeQuery);
    expect(deleteCategoryRepository.deleteCategory).toHaveBeenCalledTimes(1);
  });

  it("should return a category on success", async () => {
    const category = await testInsance(fakeQuery);
    expect(category).toEqual(fakeCategoryEntity);
  });

  it("should return null if DeleteCategoryRepository returns null", async () => {
    deleteCategoryRepository.deleteCategory.mockResolvedValueOnce(null);
    const category = await testInsance(fakeQuery);
    expect(category).toBeNull();
  });

  it("should rethrow if deleteCategory of DeleteCategoryRepository throws", async () => {
    deleteCategoryRepository.deleteCategory.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
