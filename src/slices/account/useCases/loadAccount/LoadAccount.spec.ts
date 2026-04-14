import { Query } from "@/application/types";
import { fakeAccountEntity } from "@slices/account/entities/AccountEntity.spec";
import { LoadAccountRepository } from "@slices/account/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadAccount, LoadAccount } from "./LoadAccount";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadAccount;
  let loadAccountRepository: MockProxy<LoadAccountRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadAccountRepository = mock();
    fakeQuery = { fields: { name: "Test Account", options: {} } };
    loadAccountRepository.loadAccount.mockResolvedValue(fakeAccountEntity);
  });

  beforeEach(() => {
    testInsance = loadAccount(loadAccountRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadAccount of LoadAccountRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadAccountRepository.loadAccount).toHaveBeenCalledWith(fakeQuery);
    expect(loadAccountRepository.loadAccount).toHaveBeenCalledTimes(1);
  });

  it("should return a account on success", async () => {
    const account = await testInsance(fakeQuery);
    expect(account).toEqual(fakeAccountEntity);
  });

  it("should return null if LoadAccountRepository returns null", async () => {
    loadAccountRepository.loadAccount.mockResolvedValueOnce(null);
    const account = await testInsance(fakeQuery);
    expect(account).toBeNull();
  });

  it("should rethrow if loadAccount of LoadAccountRepository throws", async () => {
    loadAccountRepository.loadAccount.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
