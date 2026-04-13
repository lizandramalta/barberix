import { Query } from "@/application/types";
import { fakeCategoryEntity } from "@slices/category/entities/CategoryEntity.spec";
import { LoadCategoryRepository } from "@slices/category/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadCategory, LoadCategory } from "./LoadCategory";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadCategory;
  let loadCategoryRepository: MockProxy<LoadCategoryRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadCategoryRepository = mock();
    fakeQuery = { fields: { name: "Test Category", options: {} } };
    loadCategoryRepository.loadCategory.mockResolvedValue(fakeCategoryEntity);
  });

  beforeEach(() => {
    testInsance = loadCategory(loadCategoryRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadCategory of LoadCategoryRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadCategoryRepository.loadCategory).toHaveBeenCalledWith(fakeQuery);
    expect(loadCategoryRepository.loadCategory).toHaveBeenCalledTimes(1);
  });

  it("should return a category on success", async () => {
    const category = await testInsance(fakeQuery);
    expect(category).toEqual(fakeCategoryEntity);
  });

  it("should return null if LoadCategoryRepository returns null", async () => {
    loadCategoryRepository.loadCategory.mockResolvedValueOnce(null);
    const category = await testInsance(fakeQuery);
    expect(category).toBeNull();
  });

  it("should rethrow if loadCategory of LoadCategoryRepository throws", async () => {
    loadCategoryRepository.loadCategory.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
