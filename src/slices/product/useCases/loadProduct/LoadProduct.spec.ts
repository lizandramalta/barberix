import { Query } from "@/application/types";
import { fakeProductEntity } from "@slices/product/entities/ProductEntity.spec";
import { LoadProductRepository } from "@slices/product/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadProduct, LoadProduct } from "./LoadProduct";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadProduct;
  let loadProductRepository: MockProxy<LoadProductRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadProductRepository = mock();
    fakeQuery = { fields: { name: "Test Product", options: {} } };
    loadProductRepository.loadProduct.mockResolvedValue(fakeProductEntity);
  });

  beforeEach(() => {
    testInsance = loadProduct(loadProductRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadProduct of LoadProductRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadProductRepository.loadProduct).toHaveBeenCalledWith(fakeQuery);
    expect(loadProductRepository.loadProduct).toHaveBeenCalledTimes(1);
  });

  it("should return a product on success", async () => {
    const product = await testInsance(fakeQuery);
    expect(product).toEqual(fakeProductEntity);
  });

  it("should return null if LoadProductRepository returns null", async () => {
    loadProductRepository.loadProduct.mockResolvedValueOnce(null);
    const product = await testInsance(fakeQuery);
    expect(product).toBeNull();
  });

  it("should rethrow if loadProduct of LoadProductRepository throws", async () => {
    loadProductRepository.loadProduct.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
