import { Query } from "@/application/types";
import { AccountData } from "@slices/account/entities/AccountEntity";
import { DeleteAccountRepository } from "@slices/account/repositories";

export type DeleteAccount = (query: Query) => Promise<AccountData | null>;
export type DeleteAccountSignature = (
  deleteAccountRepository: DeleteAccountRepository
) => DeleteAccount;

export const deleteAccount: DeleteAccountSignature =
  (deleteAccountRepository: DeleteAccountRepository): DeleteAccount =>
  async (query) => {
    const account = await deleteAccountRepository.deleteAccount(query);
    return account;
  };
