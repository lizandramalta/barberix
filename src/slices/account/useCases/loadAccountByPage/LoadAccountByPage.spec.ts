import { Query } from "@/application/types";
import { fakeAccountPaginated } from "@slices/account/entities/AccountEntity.spec";
import { LoadAccountByPageRepository } from "@slices/account/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadAccountByPage, LoadAccountByPage } from "./LoadAccountByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadAccountByPage;
  let loadAccountByPageRepository: MockProxy<LoadAccountByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadAccountByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Account", options: {} } };
    loadAccountByPageRepository.loadAccountByPage.mockResolvedValue(
      fakeAccountPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadAccountByPage(loadAccountByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadAccountByPage of LoadAccountByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadAccountByPageRepository.loadAccountByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadAccountByPageRepository.loadAccountByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a account on success", async () => {
    const account = await testInsance(fakeQuery);
    expect(account).toEqual(fakeAccountPaginated);
  });

  it("should return null if LoadAccountByPageRepository returns null", async () => {
    loadAccountByPageRepository.loadAccountByPage.mockResolvedValueOnce(null);
    const account = await testInsance(fakeQuery);
    expect(account).toBeNull();
  });

  it("should rethrow if loadAccountByPage of LoadAccountByPageRepository throws", async () => {
    loadAccountByPageRepository.loadAccountByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
