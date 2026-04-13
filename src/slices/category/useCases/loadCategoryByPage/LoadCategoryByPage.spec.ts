import { Query } from "@/application/types";
import { fakeCategoryPaginated } from "@slices/category/entities/CategoryEntity.spec";
import { LoadCategoryByPageRepository } from "@slices/category/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadCategoryByPage, LoadCategoryByPage } from "./LoadCategoryByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadCategoryByPage;
  let loadCategoryByPageRepository: MockProxy<LoadCategoryByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadCategoryByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Category", options: {} } };
    loadCategoryByPageRepository.loadCategoryByPage.mockResolvedValue(
      fakeCategoryPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadCategoryByPage(loadCategoryByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadCategoryByPage of LoadCategoryByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadCategoryByPageRepository.loadCategoryByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadCategoryByPageRepository.loadCategoryByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a category on success", async () => {
    const category = await testInsance(fakeQuery);
    expect(category).toEqual(fakeCategoryPaginated);
  });

  it("should return null if LoadCategoryByPageRepository returns null", async () => {
    loadCategoryByPageRepository.loadCategoryByPage.mockResolvedValueOnce(null);
    const category = await testInsance(fakeQuery);
    expect(category).toBeNull();
  });

  it("should rethrow if loadCategoryByPage of LoadCategoryByPageRepository throws", async () => {
    loadCategoryByPageRepository.loadCategoryByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
