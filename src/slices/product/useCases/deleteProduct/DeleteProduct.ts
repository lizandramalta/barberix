import { Query } from "@/application/types";
import { ProductData } from "@slices/product/entities/ProductEntity";
import { DeleteProductRepository } from "@slices/product/repositories";

export type DeleteProduct = (query: Query) => Promise<ProductData | null>;
export type DeleteProductSignature = (
  deleteProductRepository: DeleteProductRepository
) => DeleteProduct;

export const deleteProduct: DeleteProductSignature =
  (deleteProductRepository: DeleteProductRepository): DeleteProduct =>
  async (query) => {
    const product = await deleteProductRepository.deleteProduct(query);
    return product;
  };
