import { ProductData, ProductEntity } from "@slices/product/entities/ProductEntity";
import { AddProductRepository } from "@slices/product/repositories";

export type AddProduct = (data: ProductData) => Promise<ProductData | null>;
export type AddProductSignature = (
  addProductRepository: AddProductRepository
) => AddProduct;

export const addProduct: AddProductSignature =
  (addProductRepository: AddProductRepository): AddProduct =>
  async (data) => {
    const product = await addProductRepository.addProduct(new ProductEntity(data));
    return product;
  };
