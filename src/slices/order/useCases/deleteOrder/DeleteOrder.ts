import { Query } from "@/application/types";
import { OrderData } from "@slices/order/entities/OrderEntity";
import { DeleteOrderRepository } from "@slices/order/repositories";

export type DeleteOrder = (query: Query) => Promise<OrderData | null>;
export type DeleteOrderSignature = (
  deleteOrderRepository: DeleteOrderRepository
) => DeleteOrder;

export const deleteOrder: DeleteOrderSignature =
  (deleteOrderRepository: DeleteOrderRepository): DeleteOrder =>
  async (query) => {
    const order = await deleteOrderRepository.deleteOrder(query);
    return order;
  };
