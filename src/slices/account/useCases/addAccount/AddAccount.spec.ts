import { AddAccountRepository } from "@/slices/account/repositories";
import { AccountEntity } from "@slices/account/entities/AccountEntity";
import { fakeAccountEntity } from "@slices/account/entities/AccountEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addAccount, AddAccount } from "./AddAccount";

describe("Test", () => {
  let testInsance: AddAccount;
  let addAccountRepository: MockProxy<AddAccountRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addAccountRepository = mock();
    addAccountRepository.addAccount.mockResolvedValue(fakeAccountEntity);
  });

  beforeEach(() => {
    testInsance = addAccount(addAccountRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addAccount of AddAccountRepository with correct values", async () => {
    const account = { ...fakeAccountEntity, _id: undefined };

    await testInsance(account);
    expect(addAccountRepository.addAccount).toHaveBeenCalledWith(
      new AccountEntity(account)
    );
    expect(addAccountRepository.addAccount).toHaveBeenCalledTimes(1);
  });

  it("should return a account on success", async () => {
    const account = await testInsance(fakeAccountEntity);
    expect(account).toEqual(fakeAccountEntity);
  });

  it("should return null if AddAccountRepository returns null", async () => {
    addAccountRepository.addAccount.mockResolvedValueOnce(null);
    const account = await testInsance(fakeAccountEntity);
    expect(account).toBeNull();
  });

  it("should rethrow if addAccount of AddAccountRepository throws", async () => {
    addAccountRepository.addAccount.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeAccountEntity)).rejects.toThrow("Test error");
  });
});
