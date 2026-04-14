import { Query } from "@/application/types";
import { fakeOrderEntity } from "@slices/order/entities/OrderEntity.spec";
import { UpdateOrderRepository } from "@slices/order/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateOrder, UpdateOrder } from "./UpdateOrder";
import { OrderData } from "../../entities/OrderEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: OrderData;
  let testInsance: UpdateOrder;
  let updateOrderRepository: MockProxy<UpdateOrderRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateOrderRepository = mock();
    fakeQuery = { fields: { name: "Test Order", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Order",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateOrderRepository.updateOrder.mockResolvedValue(fakeOrderEntity);
  });

  beforeEach(() => {
    testInsance = updateOrder(updateOrderRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateOrder of UpdateOrderRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateOrderRepository.updateOrder).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateOrderRepository.updateOrder).toHaveBeenCalledTimes(1);
  });

  it("should return a order on success", async () => {
    const order = await testInsance(fakeQuery, fakeEntity);
    expect(order).toEqual(fakeOrderEntity);
  });

  it("should return null if UpdateOrderRepository returns null", async () => {
    updateOrderRepository.updateOrder.mockResolvedValueOnce(null);
    const order = await testInsance(fakeQuery, fakeEntity);
    expect(order).toBeNull();
  });

  it("should rethrow if updateOrder of UpdateOrderRepository throws", async () => {
    updateOrderRepository.updateOrder.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
