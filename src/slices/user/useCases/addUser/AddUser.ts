import { UserData, UserEntity } from "@slices/user/entities/UserEntity";
import { AddUserRepository } from "@slices/user/repositories";

export type AddUser = (data: UserData) => Promise<UserData | null>;
export type AddUserSignature = (
  addUserRepository: AddUserRepository
) => AddUser;

export const addUser: AddUserSignature =
  (addUserRepository: AddUserRepository): AddUser =>
  async (data) => {
    const user = await addUserRepository.addUser(new UserEntity(data));
    return user;
  };
