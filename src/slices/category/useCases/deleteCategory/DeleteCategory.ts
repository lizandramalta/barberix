import { Query } from "@/application/types";
import { CategoryData } from "@slices/category/entities/CategoryEntity";
import { DeleteCategoryRepository } from "@slices/category/repositories";

export type DeleteCategory = (query: Query) => Promise<CategoryData | null>;
export type DeleteCategorySignature = (
  deleteCategoryRepository: DeleteCategoryRepository
) => DeleteCategory;

export const deleteCategory: DeleteCategorySignature =
  (deleteCategoryRepository: DeleteCategoryRepository): DeleteCategory =>
  async (query) => {
    const category = await deleteCategoryRepository.deleteCategory(query);
    return category;
  };
