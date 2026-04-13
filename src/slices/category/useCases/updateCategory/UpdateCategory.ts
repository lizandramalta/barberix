import { Query } from "@/application/types";
import { CategoryData } from "@slices/category/entities/CategoryEntity";
import { UpdateCategoryRepository } from "@slices/category/repositories";

export type UpdateCategory = (
  query: Query,
  data: CategoryData
) => Promise<CategoryData | null>;
export type UpdateCategorySignature = (
  updateCategoryRepository: UpdateCategoryRepository
) => UpdateCategory;

export const updateCategory: UpdateCategorySignature =
  (updateCategoryRepository: UpdateCategoryRepository): UpdateCategory =>
  async (query, data) => {
    const category = await updateCategoryRepository.updateCategory(query, data);
    return category;
  };
