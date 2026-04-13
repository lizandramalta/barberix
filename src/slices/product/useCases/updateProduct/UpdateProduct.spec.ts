import { Query } from "@/application/types";
import { fakeProductEntity } from "@slices/product/entities/ProductEntity.spec";
import { UpdateProductRepository } from "@slices/product/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateProduct, UpdateProduct } from "./UpdateProduct";
import { ProductData } from "../../entities/ProductEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: ProductData;
  let testInsance: UpdateProduct;
  let updateProductRepository: MockProxy<UpdateProductRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateProductRepository = mock();
    fakeQuery = { fields: { name: "Test Product", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Product",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateProductRepository.updateProduct.mockResolvedValue(fakeProductEntity);
  });

  beforeEach(() => {
    testInsance = updateProduct(updateProductRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateProduct of UpdateProductRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateProductRepository.updateProduct).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateProductRepository.updateProduct).toHaveBeenCalledTimes(1);
  });

  it("should return a product on success", async () => {
    const product = await testInsance(fakeQuery, fakeEntity);
    expect(product).toEqual(fakeProductEntity);
  });

  it("should return null if UpdateProductRepository returns null", async () => {
    updateProductRepository.updateProduct.mockResolvedValueOnce(null);
    const product = await testInsance(fakeQuery, fakeEntity);
    expect(product).toBeNull();
  });

  it("should rethrow if updateProduct of UpdateProductRepository throws", async () => {
    updateProductRepository.updateProduct.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
