import { Query } from "@/application/types";
import { fakeOrderEntity } from "@slices/order/entities/OrderEntity.spec";
import { DeleteOrderRepository } from "@slices/order/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteOrder, DeleteOrder } from "./DeleteOrder";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteOrder;
  let deleteOrderRepository: MockProxy<DeleteOrderRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteOrderRepository = mock();
    fakeQuery = { fields: { name: "Test Order", options: {} } };
    deleteOrderRepository.deleteOrder.mockResolvedValue(fakeOrderEntity);
  });

  beforeEach(() => {
    testInsance = deleteOrder(deleteOrderRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteOrder of DeleteOrderRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteOrderRepository.deleteOrder).toHaveBeenCalledWith(fakeQuery);
    expect(deleteOrderRepository.deleteOrder).toHaveBeenCalledTimes(1);
  });

  it("should return a order on success", async () => {
    const order = await testInsance(fakeQuery);
    expect(order).toEqual(fakeOrderEntity);
  });

  it("should return null if DeleteOrderRepository returns null", async () => {
    deleteOrderRepository.deleteOrder.mockResolvedValueOnce(null);
    const order = await testInsance(fakeQuery);
    expect(order).toBeNull();
  });

  it("should rethrow if deleteOrder of DeleteOrderRepository throws", async () => {
    deleteOrderRepository.deleteOrder.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
