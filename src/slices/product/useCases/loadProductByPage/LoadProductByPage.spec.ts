import { Query } from "@/application/types";
import { fakeProductPaginated } from "@slices/product/entities/ProductEntity.spec";
import { LoadProductByPageRepository } from "@slices/product/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadProductByPage, LoadProductByPage } from "./LoadProductByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadProductByPage;
  let loadProductByPageRepository: MockProxy<LoadProductByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadProductByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Product", options: {} } };
    loadProductByPageRepository.loadProductByPage.mockResolvedValue(
      fakeProductPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadProductByPage(loadProductByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadProductByPage of LoadProductByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadProductByPageRepository.loadProductByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadProductByPageRepository.loadProductByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a product on success", async () => {
    const product = await testInsance(fakeQuery);
    expect(product).toEqual(fakeProductPaginated);
  });

  it("should return null if LoadProductByPageRepository returns null", async () => {
    loadProductByPageRepository.loadProductByPage.mockResolvedValueOnce(null);
    const product = await testInsance(fakeQuery);
    expect(product).toBeNull();
  });

  it("should rethrow if loadProductByPage of LoadProductByPageRepository throws", async () => {
    loadProductByPageRepository.loadProductByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
