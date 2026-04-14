import { Query } from "@/application/types";
import { fakeFidelityEntity } from "@slices/fidelity/entities/FidelityEntity.spec";
import { LoadFidelityRepository } from "@slices/fidelity/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadFidelity, LoadFidelity } from "./LoadFidelity";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadFidelity;
  let loadFidelityRepository: MockProxy<LoadFidelityRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadFidelityRepository = mock();
    fakeQuery = { fields: { name: "Test Fidelity", options: {} } };
    loadFidelityRepository.loadFidelity.mockResolvedValue(fakeFidelityEntity);
  });

  beforeEach(() => {
    testInsance = loadFidelity(loadFidelityRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadFidelity of LoadFidelityRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadFidelityRepository.loadFidelity).toHaveBeenCalledWith(fakeQuery);
    expect(loadFidelityRepository.loadFidelity).toHaveBeenCalledTimes(1);
  });

  it("should return a fidelity on success", async () => {
    const fidelity = await testInsance(fakeQuery);
    expect(fidelity).toEqual(fakeFidelityEntity);
  });

  it("should return null if LoadFidelityRepository returns null", async () => {
    loadFidelityRepository.loadFidelity.mockResolvedValueOnce(null);
    const fidelity = await testInsance(fakeQuery);
    expect(fidelity).toBeNull();
  });

  it("should rethrow if loadFidelity of LoadFidelityRepository throws", async () => {
    loadFidelityRepository.loadFidelity.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
