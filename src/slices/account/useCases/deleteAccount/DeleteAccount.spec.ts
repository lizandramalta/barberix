import { Query } from "@/application/types";
import { fakeAccountEntity } from "@slices/account/entities/AccountEntity.spec";
import { DeleteAccountRepository } from "@slices/account/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteAccount, DeleteAccount } from "./DeleteAccount";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteAccount;
  let deleteAccountRepository: MockProxy<DeleteAccountRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteAccountRepository = mock();
    fakeQuery = { fields: { name: "Test Account", options: {} } };
    deleteAccountRepository.deleteAccount.mockResolvedValue(fakeAccountEntity);
  });

  beforeEach(() => {
    testInsance = deleteAccount(deleteAccountRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteAccount of DeleteAccountRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteAccountRepository.deleteAccount).toHaveBeenCalledWith(fakeQuery);
    expect(deleteAccountRepository.deleteAccount).toHaveBeenCalledTimes(1);
  });

  it("should return a account on success", async () => {
    const account = await testInsance(fakeQuery);
    expect(account).toEqual(fakeAccountEntity);
  });

  it("should return null if DeleteAccountRepository returns null", async () => {
    deleteAccountRepository.deleteAccount.mockResolvedValueOnce(null);
    const account = await testInsance(fakeQuery);
    expect(account).toBeNull();
  });

  it("should rethrow if deleteAccount of DeleteAccountRepository throws", async () => {
    deleteAccountRepository.deleteAccount.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
