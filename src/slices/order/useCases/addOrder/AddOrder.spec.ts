import { AddOrderRepository } from "@/slices/order/repositories";
import { OrderEntity } from "@slices/order/entities/OrderEntity";
import { fakeOrderEntity } from "@slices/order/entities/OrderEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addOrder, AddOrder } from "./AddOrder";

describe("Test", () => {
  let testInsance: AddOrder;
  let addOrderRepository: MockProxy<AddOrderRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addOrderRepository = mock();
    addOrderRepository.addOrder.mockResolvedValue(fakeOrderEntity);
  });

  beforeEach(() => {
    testInsance = addOrder(addOrderRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addOrder of AddOrderRepository with correct values", async () => {
    const order = { ...fakeOrderEntity, _id: undefined };

    await testInsance(order);
    expect(addOrderRepository.addOrder).toHaveBeenCalledWith(
      new OrderEntity(order)
    );
    expect(addOrderRepository.addOrder).toHaveBeenCalledTimes(1);
  });

  it("should return a order on success", async () => {
    const order = await testInsance(fakeOrderEntity);
    expect(order).toEqual(fakeOrderEntity);
  });

  it("should return null if AddOrderRepository returns null", async () => {
    addOrderRepository.addOrder.mockResolvedValueOnce(null);
    const order = await testInsance(fakeOrderEntity);
    expect(order).toBeNull();
  });

  it("should rethrow if addOrder of AddOrderRepository throws", async () => {
    addOrderRepository.addOrder.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeOrderEntity)).rejects.toThrow("Test error");
  });
});
