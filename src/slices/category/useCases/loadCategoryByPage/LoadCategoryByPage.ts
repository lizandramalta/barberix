import { Query } from "@/application/types";
import { CategoryPaginated } from "@slices/category/entities/CategoryEntity";
import { LoadCategoryByPageRepository } from "@slices/category/repositories";

export type LoadCategoryByPage = (query: Query) => Promise<CategoryPaginated | null>;
export type LoadCategoryByPageSignature = (
  loadCategoryByPageRepository: LoadCategoryByPageRepository
) => LoadCategoryByPage;

export const loadCategoryByPage: LoadCategoryByPageSignature =
  (loadCategoryByPageRepository: LoadCategoryByPageRepository): LoadCategoryByPage =>
  async (query) => {
    const category = await loadCategoryByPageRepository.loadCategoryByPage(query);
    return category;
  };
