import { Query } from "@/application/types";
import { fakeUserEntity } from "@slices/user/entities/UserEntity.spec";
import { LoadUserRepository } from "@slices/user/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadUser, LoadUser } from "./LoadUser";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadUser;
  let loadUserRepository: MockProxy<LoadUserRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadUserRepository = mock();
    fakeQuery = { fields: { name: "Test User", options: {} } };
    loadUserRepository.loadUser.mockResolvedValue(fakeUserEntity);
  });

  beforeEach(() => {
    testInsance = loadUser(loadUserRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadUser of LoadUserRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadUserRepository.loadUser).toHaveBeenCalledWith(fakeQuery);
    expect(loadUserRepository.loadUser).toHaveBeenCalledTimes(1);
  });

  it("should return a user on success", async () => {
    const user = await testInsance(fakeQuery);
    expect(user).toEqual(fakeUserEntity);
  });

  it("should return null if LoadUserRepository returns null", async () => {
    loadUserRepository.loadUser.mockResolvedValueOnce(null);
    const user = await testInsance(fakeQuery);
    expect(user).toBeNull();
  });

  it("should rethrow if loadUser of LoadUserRepository throws", async () => {
    loadUserRepository.loadUser.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
