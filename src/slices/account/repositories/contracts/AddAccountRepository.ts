import { AccountData } from "@slices/account/entities/AccountEntity";

export interface AddAccountRepository {
  addAccount: (accountData: AccountData) => Promise<AccountData | null>;
}
