import { AddFidelityRepository } from "@/slices/fidelity/repositories";
import { FidelityEntity } from "@slices/fidelity/entities/FidelityEntity";
import { fakeFidelityEntity } from "@slices/fidelity/entities/FidelityEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addFidelity, AddFidelity } from "./AddFidelity";

describe("Test", () => {
  let testInsance: AddFidelity;
  let addFidelityRepository: MockProxy<AddFidelityRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addFidelityRepository = mock();
    addFidelityRepository.addFidelity.mockResolvedValue(fakeFidelityEntity);
  });

  beforeEach(() => {
    testInsance = addFidelity(addFidelityRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addFidelity of AddFidelityRepository with correct values", async () => {
    const fidelity = { ...fakeFidelityEntity, _id: undefined };

    await testInsance(fidelity);
    expect(addFidelityRepository.addFidelity).toHaveBeenCalledWith(
      new FidelityEntity(fidelity)
    );
    expect(addFidelityRepository.addFidelity).toHaveBeenCalledTimes(1);
  });

  it("should return a fidelity on success", async () => {
    const fidelity = await testInsance(fakeFidelityEntity);
    expect(fidelity).toEqual(fakeFidelityEntity);
  });

  it("should return null if AddFidelityRepository returns null", async () => {
    addFidelityRepository.addFidelity.mockResolvedValueOnce(null);
    const fidelity = await testInsance(fakeFidelityEntity);
    expect(fidelity).toBeNull();
  });

  it("should rethrow if addFidelity of AddFidelityRepository throws", async () => {
    addFidelityRepository.addFidelity.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeFidelityEntity)).rejects.toThrow("Test error");
  });
});
