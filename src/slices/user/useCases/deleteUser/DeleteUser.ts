import { Query } from "@/application/types";
import { UserData } from "@slices/user/entities/UserEntity";
import { DeleteUserRepository } from "@slices/user/repositories";

export type DeleteUser = (query: Query) => Promise<UserData | null>;
export type DeleteUserSignature = (
  deleteUserRepository: DeleteUserRepository
) => DeleteUser;

export const deleteUser: DeleteUserSignature =
  (deleteUserRepository: DeleteUserRepository): DeleteUser =>
  async (query) => {
    const user = await deleteUserRepository.deleteUser(query);
    return user;
  };
