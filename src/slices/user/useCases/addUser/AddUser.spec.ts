import { AddUserRepository } from "@/slices/user/repositories";
import { UserEntity } from "@slices/user/entities/UserEntity";
import { fakeUserEntity } from "@slices/user/entities/UserEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addUser, AddUser } from "./AddUser";

describe("Test", () => {
  let testInsance: AddUser;
  let addUserRepository: MockProxy<AddUserRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addUserRepository = mock();
    addUserRepository.addUser.mockResolvedValue(fakeUserEntity);
  });

  beforeEach(() => {
    testInsance = addUser(addUserRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addUser of AddUserRepository with correct values", async () => {
    const user = { ...fakeUserEntity, _id: undefined };

    await testInsance(user);
    expect(addUserRepository.addUser).toHaveBeenCalledWith(
      new UserEntity(user)
    );
    expect(addUserRepository.addUser).toHaveBeenCalledTimes(1);
  });

  it("should return a user on success", async () => {
    const user = await testInsance(fakeUserEntity);
    expect(user).toEqual(fakeUserEntity);
  });

  it("should return null if AddUserRepository returns null", async () => {
    addUserRepository.addUser.mockResolvedValueOnce(null);
    const user = await testInsance(fakeUserEntity);
    expect(user).toBeNull();
  });

  it("should rethrow if addUser of AddUserRepository throws", async () => {
    addUserRepository.addUser.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeUserEntity)).rejects.toThrow("Test error");
  });
});
