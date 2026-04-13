import { Query } from "@/application/types";
import { ProductData } from "@slices/product/entities/ProductEntity";
import { LoadProductRepository } from "@slices/product/repositories";

export type LoadProduct = (query: Query) => Promise<ProductData | null>;
export type LoadProductSignature = (
  loadProductRepository: LoadProductRepository
) => LoadProduct;

export const loadProduct: LoadProductSignature =
  (loadProductRepository: LoadProductRepository): LoadProduct =>
  async (query) => {
    const product = await loadProductRepository.loadProduct(query);
    return product;
  };
