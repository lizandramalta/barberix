import { UserData } from "@slices/user/entities/UserEntity";

export interface AddUserRepository {
  addUser: (userData: UserData) => Promise<UserData | null>;
}
