import { Query } from "@/application/types";
import { fakeOwnerPaginated } from "@slices/owner/entities/OwnerEntity.spec";
import { LoadOwnerByPageRepository } from "@slices/owner/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadOwnerByPage, LoadOwnerByPage } from "./LoadOwnerByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadOwnerByPage;
  let loadOwnerByPageRepository: MockProxy<LoadOwnerByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadOwnerByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Owner", options: {} } };
    loadOwnerByPageRepository.loadOwnerByPage.mockResolvedValue(
      fakeOwnerPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadOwnerByPage(loadOwnerByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadOwnerByPage of LoadOwnerByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadOwnerByPageRepository.loadOwnerByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadOwnerByPageRepository.loadOwnerByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a owner on success", async () => {
    const owner = await testInsance(fakeQuery);
    expect(owner).toEqual(fakeOwnerPaginated);
  });

  it("should return null if LoadOwnerByPageRepository returns null", async () => {
    loadOwnerByPageRepository.loadOwnerByPage.mockResolvedValueOnce(null);
    const owner = await testInsance(fakeQuery);
    expect(owner).toBeNull();
  });

  it("should rethrow if loadOwnerByPage of LoadOwnerByPageRepository throws", async () => {
    loadOwnerByPageRepository.loadOwnerByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
