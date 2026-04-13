import { Query } from "@/application/types";
import { UserData } from "@slices/user/entities/UserEntity";
import { UpdateUserRepository } from "@slices/user/repositories";

export type UpdateUser = (
  query: Query,
  data: UserData
) => Promise<UserData | null>;
export type UpdateUserSignature = (
  updateUserRepository: UpdateUserRepository
) => UpdateUser;

export const updateUser: UpdateUserSignature =
  (updateUserRepository: UpdateUserRepository): UpdateUser =>
  async (query, data) => {
    const user = await updateUserRepository.updateUser(query, data);
    return user;
  };
