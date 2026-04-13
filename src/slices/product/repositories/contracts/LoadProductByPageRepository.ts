import { Query } from "@/application/types";
import { ProductPaginated } from "@slices/product/entities/ProductEntity";

export interface LoadProductByPageRepository {
  loadProductByPage: (query: Query) => Promise<ProductPaginated | null>;
}
