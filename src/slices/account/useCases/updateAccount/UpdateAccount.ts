import { Query } from "@/application/types";
import { AccountData } from "@slices/account/entities/AccountEntity";
import { UpdateAccountRepository } from "@slices/account/repositories";

export type UpdateAccount = (
  query: Query,
  data: AccountData
) => Promise<AccountData | null>;
export type UpdateAccountSignature = (
  updateAccountRepository: UpdateAccountRepository
) => UpdateAccount;

export const updateAccount: UpdateAccountSignature =
  (updateAccountRepository: UpdateAccountRepository): UpdateAccount =>
  async (query, data) => {
    const account = await updateAccountRepository.updateAccount(query, data);
    return account;
  };
