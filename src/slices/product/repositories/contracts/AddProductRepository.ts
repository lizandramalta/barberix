import { ProductData } from "@slices/product/entities/ProductEntity";

export interface AddProductRepository {
  addProduct: (productData: ProductData) => Promise<ProductData | null>;
}
