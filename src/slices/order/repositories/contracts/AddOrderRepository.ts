import { OrderData } from "@slices/order/entities/OrderEntity";

export interface AddOrderRepository {
  addOrder: (orderData: OrderData) => Promise<OrderData | null>;
}
