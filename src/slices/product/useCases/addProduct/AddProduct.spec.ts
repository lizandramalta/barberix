import { AddProductRepository } from "@/slices/product/repositories";
import { ProductEntity } from "@slices/product/entities/ProductEntity";
import { fakeProductEntity } from "@slices/product/entities/ProductEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addProduct, AddProduct } from "./AddProduct";

describe("Test", () => {
  let testInsance: AddProduct;
  let addProductRepository: MockProxy<AddProductRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addProductRepository = mock();
    addProductRepository.addProduct.mockResolvedValue(fakeProductEntity);
  });

  beforeEach(() => {
    testInsance = addProduct(addProductRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addProduct of AddProductRepository with correct values", async () => {
    const product = { ...fakeProductEntity, _id: undefined };

    await testInsance(product);
    expect(addProductRepository.addProduct).toHaveBeenCalledWith(
      new ProductEntity(product)
    );
    expect(addProductRepository.addProduct).toHaveBeenCalledTimes(1);
  });

  it("should return a product on success", async () => {
    const product = await testInsance(fakeProductEntity);
    expect(product).toEqual(fakeProductEntity);
  });

  it("should return null if AddProductRepository returns null", async () => {
    addProductRepository.addProduct.mockResolvedValueOnce(null);
    const product = await testInsance(fakeProductEntity);
    expect(product).toBeNull();
  });

  it("should rethrow if addProduct of AddProductRepository throws", async () => {
    addProductRepository.addProduct.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeProductEntity)).rejects.toThrow("Test error");
  });
});
