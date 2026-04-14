import { Query } from "@/application/types";
import { fakeOrderEntity } from "@slices/order/entities/OrderEntity.spec";
import { LoadOrderRepository } from "@slices/order/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadOrder, LoadOrder } from "./LoadOrder";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadOrder;
  let loadOrderRepository: MockProxy<LoadOrderRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadOrderRepository = mock();
    fakeQuery = { fields: { name: "Test Order", options: {} } };
    loadOrderRepository.loadOrder.mockResolvedValue(fakeOrderEntity);
  });

  beforeEach(() => {
    testInsance = loadOrder(loadOrderRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadOrder of LoadOrderRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadOrderRepository.loadOrder).toHaveBeenCalledWith(fakeQuery);
    expect(loadOrderRepository.loadOrder).toHaveBeenCalledTimes(1);
  });

  it("should return a order on success", async () => {
    const order = await testInsance(fakeQuery);
    expect(order).toEqual(fakeOrderEntity);
  });

  it("should return null if LoadOrderRepository returns null", async () => {
    loadOrderRepository.loadOrder.mockResolvedValueOnce(null);
    const order = await testInsance(fakeQuery);
    expect(order).toBeNull();
  });

  it("should rethrow if loadOrder of LoadOrderRepository throws", async () => {
    loadOrderRepository.loadOrder.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
