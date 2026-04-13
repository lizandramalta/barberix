export type ProductData = {
  _id?: string;
  createdById: string;
  name: string;
  quantity: number;
  active?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

export type ProductPaginated = {
  products: ProductData[];
  total: number;
};

export class ProductEntity {
  createdById: string;
  name: string;
  quantity: number;
  active?: boolean;
  description?: string;
  image?: string;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(product: ProductData) {
    this.createdById = product.createdById;
    this.name = product.name;
    this.quantity = product.quantity;
    this.active = true;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}
