import { Query } from "@/application/types";
import { fakeProductEntity } from "@slices/product/entities/ProductEntity.spec";
import { DeleteProductRepository } from "@slices/product/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteProduct, DeleteProduct } from "./DeleteProduct";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteProduct;
  let deleteProductRepository: MockProxy<DeleteProductRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteProductRepository = mock();
    fakeQuery = { fields: { name: "Test Product", options: {} } };
    deleteProductRepository.deleteProduct.mockResolvedValue(fakeProductEntity);
  });

  beforeEach(() => {
    testInsance = deleteProduct(deleteProductRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteProduct of DeleteProductRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteProductRepository.deleteProduct).toHaveBeenCalledWith(fakeQuery);
    expect(deleteProductRepository.deleteProduct).toHaveBeenCalledTimes(1);
  });

  it("should return a product on success", async () => {
    const product = await testInsance(fakeQuery);
    expect(product).toEqual(fakeProductEntity);
  });

  it("should return null if DeleteProductRepository returns null", async () => {
    deleteProductRepository.deleteProduct.mockResolvedValueOnce(null);
    const product = await testInsance(fakeQuery);
    expect(product).toBeNull();
  });

  it("should rethrow if deleteProduct of DeleteProductRepository throws", async () => {
    deleteProductRepository.deleteProduct.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
