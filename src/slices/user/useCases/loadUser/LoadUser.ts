import { Query } from "@/application/types";
import { UserData } from "@slices/user/entities/UserEntity";
import { LoadUserRepository } from "@slices/user/repositories";

export type LoadUser = (query: Query) => Promise<UserData | null>;
export type LoadUserSignature = (
  loadUserRepository: LoadUserRepository
) => LoadUser;

export const loadUser: LoadUserSignature =
  (loadUserRepository: LoadUserRepository): LoadUser =>
  async (query) => {
    const user = await loadUserRepository.loadUser(query);
    return user;
  };
