import { Query } from "@/application/types";
import { fakeOrderPaginated } from "@slices/order/entities/OrderEntity.spec";
import { LoadOrderByPageRepository } from "@slices/order/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadOrderByPage, LoadOrderByPage } from "./LoadOrderByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadOrderByPage;
  let loadOrderByPageRepository: MockProxy<LoadOrderByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadOrderByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Order", options: {} } };
    loadOrderByPageRepository.loadOrderByPage.mockResolvedValue(
      fakeOrderPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadOrderByPage(loadOrderByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadOrderByPage of LoadOrderByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadOrderByPageRepository.loadOrderByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadOrderByPageRepository.loadOrderByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a order on success", async () => {
    const order = await testInsance(fakeQuery);
    expect(order).toEqual(fakeOrderPaginated);
  });

  it("should return null if LoadOrderByPageRepository returns null", async () => {
    loadOrderByPageRepository.loadOrderByPage.mockResolvedValueOnce(null);
    const order = await testInsance(fakeQuery);
    expect(order).toBeNull();
  });

  it("should rethrow if loadOrderByPage of LoadOrderByPageRepository throws", async () => {
    loadOrderByPageRepository.loadOrderByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
