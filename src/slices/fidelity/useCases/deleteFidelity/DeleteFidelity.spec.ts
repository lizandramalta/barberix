import { Query } from "@/application/types";
import { fakeFidelityEntity } from "@slices/fidelity/entities/FidelityEntity.spec";
import { DeleteFidelityRepository } from "@slices/fidelity/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteFidelity, DeleteFidelity } from "./DeleteFidelity";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteFidelity;
  let deleteFidelityRepository: MockProxy<DeleteFidelityRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteFidelityRepository = mock();
    fakeQuery = { fields: { name: "Test Fidelity", options: {} } };
    deleteFidelityRepository.deleteFidelity.mockResolvedValue(fakeFidelityEntity);
  });

  beforeEach(() => {
    testInsance = deleteFidelity(deleteFidelityRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteFidelity of DeleteFidelityRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteFidelityRepository.deleteFidelity).toHaveBeenCalledWith(fakeQuery);
    expect(deleteFidelityRepository.deleteFidelity).toHaveBeenCalledTimes(1);
  });

  it("should return a fidelity on success", async () => {
    const fidelity = await testInsance(fakeQuery);
    expect(fidelity).toEqual(fakeFidelityEntity);
  });

  it("should return null if DeleteFidelityRepository returns null", async () => {
    deleteFidelityRepository.deleteFidelity.mockResolvedValueOnce(null);
    const fidelity = await testInsance(fakeQuery);
    expect(fidelity).toBeNull();
  });

  it("should rethrow if deleteFidelity of DeleteFidelityRepository throws", async () => {
    deleteFidelityRepository.deleteFidelity.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
