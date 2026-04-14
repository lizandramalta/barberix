import { Query } from "@/application/types";
import { fakeFidelityPaginated } from "@slices/fidelity/entities/FidelityEntity.spec";
import { LoadFidelityByPageRepository } from "@slices/fidelity/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadFidelityByPage, LoadFidelityByPage } from "./LoadFidelityByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadFidelityByPage;
  let loadFidelityByPageRepository: MockProxy<LoadFidelityByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadFidelityByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Fidelity", options: {} } };
    loadFidelityByPageRepository.loadFidelityByPage.mockResolvedValue(
      fakeFidelityPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadFidelityByPage(loadFidelityByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadFidelityByPage of LoadFidelityByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadFidelityByPageRepository.loadFidelityByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadFidelityByPageRepository.loadFidelityByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a fidelity on success", async () => {
    const fidelity = await testInsance(fakeQuery);
    expect(fidelity).toEqual(fakeFidelityPaginated);
  });

  it("should return null if LoadFidelityByPageRepository returns null", async () => {
    loadFidelityByPageRepository.loadFidelityByPage.mockResolvedValueOnce(null);
    const fidelity = await testInsance(fakeQuery);
    expect(fidelity).toBeNull();
  });

  it("should rethrow if loadFidelityByPage of LoadFidelityByPageRepository throws", async () => {
    loadFidelityByPageRepository.loadFidelityByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
