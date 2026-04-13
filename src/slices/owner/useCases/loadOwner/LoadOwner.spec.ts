import { Query } from "@/application/types";
import { fakeOwnerEntity } from "@slices/owner/entities/OwnerEntity.spec";
import { LoadOwnerRepository } from "@slices/owner/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadOwner, LoadOwner } from "./LoadOwner";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadOwner;
  let loadOwnerRepository: MockProxy<LoadOwnerRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadOwnerRepository = mock();
    fakeQuery = { fields: { name: "Test Owner", options: {} } };
    loadOwnerRepository.loadOwner.mockResolvedValue(fakeOwnerEntity);
  });

  beforeEach(() => {
    testInsance = loadOwner(loadOwnerRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadOwner of LoadOwnerRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadOwnerRepository.loadOwner).toHaveBeenCalledWith(fakeQuery);
    expect(loadOwnerRepository.loadOwner).toHaveBeenCalledTimes(1);
  });

  it("should return a owner on success", async () => {
    const owner = await testInsance(fakeQuery);
    expect(owner).toEqual(fakeOwnerEntity);
  });

  it("should return null if LoadOwnerRepository returns null", async () => {
    loadOwnerRepository.loadOwner.mockResolvedValueOnce(null);
    const owner = await testInsance(fakeQuery);
    expect(owner).toBeNull();
  });

  it("should rethrow if loadOwner of LoadOwnerRepository throws", async () => {
    loadOwnerRepository.loadOwner.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
