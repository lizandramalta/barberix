import { Query } from "@/application/types";
import { ProductData } from "@slices/product/entities/ProductEntity";
import { UpdateProductRepository } from "@slices/product/repositories";

export type UpdateProduct = (
  query: Query,
  data: ProductData
) => Promise<ProductData | null>;
export type UpdateProductSignature = (
  updateProductRepository: UpdateProductRepository
) => UpdateProduct;

export const updateProduct: UpdateProductSignature =
  (updateProductRepository: UpdateProductRepository): UpdateProduct =>
  async (query, data) => {
    const product = await updateProductRepository.updateProduct(query, data);
    return product;
  };
