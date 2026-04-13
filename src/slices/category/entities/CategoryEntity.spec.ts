import { CategoryData, CategoryEntity } from "./CategoryEntity";
import MockDate from "mockdate";

export const fakeCategoryEntity: CategoryData = {
  _id: "123",
  createdById: "user123",
  name: "Test Category",
  active: false,
  description: "This is a test category",
  image: "http://example.com/image.jpg",
  createdAt: new Date("2024-01-01T00:00:00.000Z"),
  updatedAt: new Date("2024-01-01T00:00:00.000Z"),
};

export const fakeCategoryPaginated = {
  categorys: [
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
    fakeCategoryEntity,
  ],
  total: 11,
};

describe("Category", () => {
  beforeAll(() => {
    MockDate.set("2024-01-01T00:00:00.000Z");
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("can be created", () => {
    const obj = new CategoryEntity(fakeCategoryEntity);
    expect(obj).toBeTruthy();
    expect(obj).toEqual({
      ...fakeCategoryEntity,
      _id: undefined,
      active: true,
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      updatedAt: new Date("2024-01-01T00:00:00.000Z"),
    });
  });
});
