import { Query } from "@/application/types";
import { fakeUserPaginated } from "@slices/user/entities/UserEntity.spec";
import { LoadUserByPageRepository } from "@slices/user/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadUserByPage, LoadUserByPage } from "./LoadUserByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadUserByPage;
  let loadUserByPageRepository: MockProxy<LoadUserByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadUserByPageRepository = mock();
    fakeQuery = { fields: { name: "Test User", options: {} } };
    loadUserByPageRepository.loadUserByPage.mockResolvedValue(
      fakeUserPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadUserByPage(loadUserByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadUserByPage of LoadUserByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadUserByPageRepository.loadUserByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadUserByPageRepository.loadUserByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a user on success", async () => {
    const user = await testInsance(fakeQuery);
    expect(user).toEqual(fakeUserPaginated);
  });

  it("should return null if LoadUserByPageRepository returns null", async () => {
    loadUserByPageRepository.loadUserByPage.mockResolvedValueOnce(null);
    const user = await testInsance(fakeQuery);
    expect(user).toBeNull();
  });

  it("should rethrow if loadUserByPage of LoadUserByPageRepository throws", async () => {
    loadUserByPageRepository.loadUserByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
