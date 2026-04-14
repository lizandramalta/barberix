import { Query } from "@/application/types";
import { AccountData } from "@slices/account/entities/AccountEntity";
import { LoadAccountRepository } from "@slices/account/repositories";

export type LoadAccount = (query: Query) => Promise<AccountData | null>;
export type LoadAccountSignature = (
  loadAccountRepository: LoadAccountRepository
) => LoadAccount;

export const loadAccount: LoadAccountSignature =
  (loadAccountRepository: LoadAccountRepository): LoadAccount =>
  async (query) => {
    const account = await loadAccountRepository.loadAccount(query);
    return account;
  };
