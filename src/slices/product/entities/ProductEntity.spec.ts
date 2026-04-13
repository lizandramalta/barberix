import { ProductData, ProductEntity } from "./ProductEntity";
import MockDate from "mockdate";

export const fakeProductEntity: ProductData = {
  _id: "123",
  createdById: "user123",
  name: "Test Product",
  quantity: 10,
  active: false,
  createdAt: new Date("2024-01-01T00:00:00.000Z"),
  updatedAt: new Date("2024-01-01T00:00:00.000Z"),
};

export const fakeProductPaginated = {
  products: [
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
    fakeProductEntity,
  ],
  total: 11,
};

describe("Product", () => {
  beforeAll(() => {
    MockDate.set("2024-01-01T00:00:00.000Z");
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("can be created", () => {
    const obj = new ProductEntity(fakeProductEntity);
    expect(obj).toBeTruthy();
    expect(obj).toEqual({
      ...fakeProductEntity,
      _id: undefined,
      active: true,
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      updatedAt: new Date("2024-01-01T00:00:00.000Z"),
    });
  });
});
