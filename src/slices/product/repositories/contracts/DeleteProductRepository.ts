import { Query } from "@/application/types";
import { ProductData } from "@slices/product/entities/ProductEntity";

export interface DeleteProductRepository {
  deleteProduct: (query: Query) => Promise<ProductData | null>;
}
