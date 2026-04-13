import { CategoryData } from "@slices/category/entities/CategoryEntity";
import { AddCategoryRepository } from "@slices/category/repositories";

export type AddCategory = (data: CategoryData) => Promise<CategoryData | null>;
export type AddCategorySignature = (
  addCategoryRepository: AddCategoryRepository
) => AddCategory;

export const addCategory: AddCategorySignature =
  (addCategoryRepository: AddCategoryRepository): AddCategory =>
  async (data) => {
    const category = await addCategoryRepository.addCategory(data);
    return category;
  };
