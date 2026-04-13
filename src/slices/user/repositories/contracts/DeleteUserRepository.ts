import { Query } from "@/application/types";
import { UserData } from "@slices/user/entities/UserEntity";

export interface DeleteUserRepository {
  deleteUser: (query: Query) => Promise<UserData | null>;
}
