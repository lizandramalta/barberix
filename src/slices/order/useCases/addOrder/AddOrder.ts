import { OrderData, OrderEntity } from "@slices/order/entities/OrderEntity";
import { AddOrderRepository } from "@slices/order/repositories";

export type AddOrder = (data: OrderData) => Promise<OrderData | null>;
export type AddOrderSignature = (
  addOrderRepository: AddOrderRepository
) => AddOrder;

export const addOrder: AddOrderSignature =
  (addOrderRepository: AddOrderRepository): AddOrder =>
  async (data) => {
    const order = await addOrderRepository.addOrder(new OrderEntity(data));
    return order;
  };
