import { CategoryData } from "@slices/category/entities/CategoryEntity";
import { AddCategoryRepository } from "@slices/category/repositories";

export type AddCategory = (data: CategoryData) => Promise<CategoryData | null>;

export const addCategory =
  (addCategoryRepository: AddCategoryRepository): AddCategory =>
  async (data) => {
    const category = await addCategoryRepository.addCategory(data);
    return category;
  };
