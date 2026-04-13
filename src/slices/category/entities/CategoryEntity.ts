export type CategoryData = {
  _id?: string;
  createdById: string;
  name: string;
  active?: boolean;
  description?: string;
  image?: string;
  createdAt?: Date;
  updatedAt?: Date;
};

export type CategoryPaginated = {
  categorys: CategoryData[];
  total: number;
};

export class CategoryEntity {
  _id?: string;
  createdById: string;
  name: string;
  active?: boolean;
  description?: string;
  image?: string;
  createdAt?: Date;
  updatedAt?: Date;

  constructor(category: CategoryData) {
    this.createdById = category.createdById;
    this.name = category.name;
    this.active = true;
    this.description = category.description;
    this.image = category.image;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }
}
