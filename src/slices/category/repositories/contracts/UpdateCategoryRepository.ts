import { Query } from "@/application/types";
import { CategoryData } from "@slices/category/entities/CategoryEntity";

export interface UpdateCategoryRepository {
  updateCategory: (query: Query, data: CategoryData) => Promise<CategoryData | null>;
}
