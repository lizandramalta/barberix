import { Query } from "@/application/types";
import { OrderData } from "@slices/order/entities/OrderEntity";
import { LoadOrderRepository } from "@slices/order/repositories";

export type LoadOrder = (query: Query) => Promise<OrderData | null>;
export type LoadOrderSignature = (
  loadOrderRepository: LoadOrderRepository
) => LoadOrder;

export const loadOrder: LoadOrderSignature =
  (loadOrderRepository: LoadOrderRepository): LoadOrder =>
  async (query) => {
    const order = await loadOrderRepository.loadOrder(query);
    return order;
  };
