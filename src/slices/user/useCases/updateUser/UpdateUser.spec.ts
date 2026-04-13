import { Query } from "@/application/types";
import { fakeUserEntity } from "@slices/user/entities/UserEntity.spec";
import { UpdateUserRepository } from "@slices/user/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateUser, UpdateUser } from "./UpdateUser";
import { UserData } from "../../entities/UserEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: UserData;
  let testInsance: UpdateUser;
  let updateUserRepository: MockProxy<UpdateUserRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateUserRepository = mock();
    fakeQuery = { fields: { name: "Test User", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test User",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateUserRepository.updateUser.mockResolvedValue(fakeUserEntity);
  });

  beforeEach(() => {
    testInsance = updateUser(updateUserRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateUser of UpdateUserRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateUserRepository.updateUser).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateUserRepository.updateUser).toHaveBeenCalledTimes(1);
  });

  it("should return a user on success", async () => {
    const user = await testInsance(fakeQuery, fakeEntity);
    expect(user).toEqual(fakeUserEntity);
  });

  it("should return null if UpdateUserRepository returns null", async () => {
    updateUserRepository.updateUser.mockResolvedValueOnce(null);
    const user = await testInsance(fakeQuery, fakeEntity);
    expect(user).toBeNull();
  });

  it("should rethrow if updateUser of UpdateUserRepository throws", async () => {
    updateUserRepository.updateUser.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
