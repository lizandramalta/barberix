import { Query } from "@/application/types";
import { UserData } from "@slices/user/entities/UserEntity";

export interface UpdateUserRepository {
  updateUser: (query: Query, data: UserData) => Promise<UserData | null>;
}
