import { Query } from "@/application/types";
import { AccountPaginated } from "@slices/account/entities/AccountEntity";
import { LoadAccountByPageRepository } from "@slices/account/repositories";

export type LoadAccountByPage = (query: Query) => Promise<AccountPaginated | null>;
export type LoadAccountByPageSignature = (
  loadAccountByPageRepository: LoadAccountByPageRepository
) => LoadAccountByPage;

export const loadAccountByPage: LoadAccountByPageSignature =
  (loadAccountByPageRepository: LoadAccountByPageRepository): LoadAccountByPage =>
  async (query) => {
    const account = await loadAccountByPageRepository.loadAccountByPage(query);
    return account;
  };
