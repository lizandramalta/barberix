import { CategoryData } from "@slices/category/entities/CategoryEntity";

export interface AddCategoryRepository {
  addCategory: (categoryData: CategoryData) => Promise<CategoryData | null>;
}
