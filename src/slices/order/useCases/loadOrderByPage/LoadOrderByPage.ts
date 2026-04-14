import { Query } from "@/application/types";
import { OrderPaginated } from "@slices/order/entities/OrderEntity";
import { LoadOrderByPageRepository } from "@slices/order/repositories";

export type LoadOrderByPage = (query: Query) => Promise<OrderPaginated | null>;
export type LoadOrderByPageSignature = (
  loadOrderByPageRepository: LoadOrderByPageRepository
) => LoadOrderByPage;

export const loadOrderByPage: LoadOrderByPageSignature =
  (loadOrderByPageRepository: LoadOrderByPageRepository): LoadOrderByPage =>
  async (query) => {
    const order = await loadOrderByPageRepository.loadOrderByPage(query);
    return order;
  };
