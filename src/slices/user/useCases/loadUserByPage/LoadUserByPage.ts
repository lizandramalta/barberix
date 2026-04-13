import { Query } from "@/application/types";
import { UserPaginated } from "@slices/user/entities/UserEntity";
import { LoadUserByPageRepository } from "@slices/user/repositories";

export type LoadUserByPage = (query: Query) => Promise<UserPaginated | null>;
export type LoadUserByPageSignature = (
  loadUserByPageRepository: LoadUserByPageRepository
) => LoadUserByPage;

export const loadUserByPage: LoadUserByPageSignature =
  (loadUserByPageRepository: LoadUserByPageRepository): LoadUserByPage =>
  async (query) => {
    const user = await loadUserByPageRepository.loadUserByPage(query);
    return user;
  };
