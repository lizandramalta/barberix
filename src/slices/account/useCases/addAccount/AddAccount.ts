import { AccountData, AccountEntity } from "@slices/account/entities/AccountEntity";
import { AddAccountRepository } from "@slices/account/repositories";

export type AddAccount = (data: AccountData) => Promise<AccountData | null>;
export type AddAccountSignature = (
  addAccountRepository: AddAccountRepository
) => AddAccount;

export const addAccount: AddAccountSignature =
  (addAccountRepository: AddAccountRepository): AddAccount =>
  async (data) => {
    const account = await addAccountRepository.addAccount(new AccountEntity(data));
    return account;
  };
