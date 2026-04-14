import { Query } from "@/application/types";
import { OrderData } from "@slices/order/entities/OrderEntity";
import { UpdateOrderRepository } from "@slices/order/repositories";

export type UpdateOrder = (
  query: Query,
  data: OrderData
) => Promise<OrderData | null>;
export type UpdateOrderSignature = (
  updateOrderRepository: UpdateOrderRepository
) => UpdateOrder;

export const updateOrder: UpdateOrderSignature =
  (updateOrderRepository: UpdateOrderRepository): UpdateOrder =>
  async (query, data) => {
    const order = await updateOrderRepository.updateOrder(query, data);
    return order;
  };
