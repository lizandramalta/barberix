import { Query } from "@/application/types";
import { fakeAccountEntity } from "@slices/account/entities/AccountEntity.spec";
import { UpdateAccountRepository } from "@slices/account/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateAccount, UpdateAccount } from "./UpdateAccount";
import { AccountData } from "../../entities/AccountEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: AccountData;
  let testInsance: UpdateAccount;
  let updateAccountRepository: MockProxy<UpdateAccountRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateAccountRepository = mock();
    fakeQuery = { fields: { name: "Test Account", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Account",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateAccountRepository.updateAccount.mockResolvedValue(fakeAccountEntity);
  });

  beforeEach(() => {
    testInsance = updateAccount(updateAccountRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateAccount of UpdateAccountRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateAccountRepository.updateAccount).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateAccountRepository.updateAccount).toHaveBeenCalledTimes(1);
  });

  it("should return a account on success", async () => {
    const account = await testInsance(fakeQuery, fakeEntity);
    expect(account).toEqual(fakeAccountEntity);
  });

  it("should return null if UpdateAccountRepository returns null", async () => {
    updateAccountRepository.updateAccount.mockResolvedValueOnce(null);
    const account = await testInsance(fakeQuery, fakeEntity);
    expect(account).toBeNull();
  });

  it("should rethrow if updateAccount of UpdateAccountRepository throws", async () => {
    updateAccountRepository.updateAccount.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
