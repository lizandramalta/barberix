import { Query } from "@/application/types";
import { CategoryData } from "@slices/category/entities/CategoryEntity";
import { LoadCategoryRepository } from "@slices/category/repositories";

export type LoadCategory = (query: Query) => Promise<CategoryData | null>;
export type LoadCategorySignature = (
  loadCategoryRepository: LoadCategoryRepository
) => LoadCategory;

export const loadCategory: LoadCategorySignature =
  (loadCategoryRepository: LoadCategoryRepository): LoadCategory =>
  async (query) => {
    const category = await loadCategoryRepository.loadCategory(query);
    return category;
  };
