import { Query } from "@/application/types";
import { OrderData } from "@slices/order/entities/OrderEntity";

export interface LoadOrderRepository {
  loadOrder: (query: Query) => Promise<OrderData | null>;
}
