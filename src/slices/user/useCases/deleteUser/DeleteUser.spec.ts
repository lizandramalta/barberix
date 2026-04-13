import { Query } from "@/application/types";
import { fakeUserEntity } from "@slices/user/entities/UserEntity.spec";
import { DeleteUserRepository } from "@slices/user/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteUser, DeleteUser } from "./DeleteUser";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteUser;
  let deleteUserRepository: MockProxy<DeleteUserRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteUserRepository = mock();
    fakeQuery = { fields: { name: "Test User", options: {} } };
    deleteUserRepository.deleteUser.mockResolvedValue(fakeUserEntity);
  });

  beforeEach(() => {
    testInsance = deleteUser(deleteUserRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteUser of DeleteUserRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteUserRepository.deleteUser).toHaveBeenCalledWith(fakeQuery);
    expect(deleteUserRepository.deleteUser).toHaveBeenCalledTimes(1);
  });

  it("should return a user on success", async () => {
    const user = await testInsance(fakeQuery);
    expect(user).toEqual(fakeUserEntity);
  });

  it("should return null if DeleteUserRepository returns null", async () => {
    deleteUserRepository.deleteUser.mockResolvedValueOnce(null);
    const user = await testInsance(fakeQuery);
    expect(user).toBeNull();
  });

  it("should rethrow if deleteUser of DeleteUserRepository throws", async () => {
    deleteUserRepository.deleteUser.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
