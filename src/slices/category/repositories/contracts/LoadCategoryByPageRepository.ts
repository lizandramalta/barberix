import { Query } from "@/application/types";
import { CategoryPaginated } from "@slices/category/entities/CategoryEntity";

export interface LoadCategoryByPageRepository {
  loadCategoryByPage: (query: Query) => Promise<CategoryPaginated | null>;
}
