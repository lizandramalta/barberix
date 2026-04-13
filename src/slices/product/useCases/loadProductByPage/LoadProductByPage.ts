import { Query } from "@/application/types";
import { ProductPaginated } from "@slices/product/entities/ProductEntity";
import { LoadProductByPageRepository } from "@slices/product/repositories";

export type LoadProductByPage = (query: Query) => Promise<ProductPaginated | null>;
export type LoadProductByPageSignature = (
  loadProductByPageRepository: LoadProductByPageRepository
) => LoadProductByPage;

export const loadProductByPage: LoadProductByPageSignature =
  (loadProductByPageRepository: LoadProductByPageRepository): LoadProductByPage =>
  async (query) => {
    const product = await loadProductByPageRepository.loadProductByPage(query);
    return product;
  };
