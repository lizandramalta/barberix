import { Query } from "@/application/types";
import { fakeFidelityEntity } from "@slices/fidelity/entities/FidelityEntity.spec";
import { UpdateFidelityRepository } from "@slices/fidelity/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateFidelity, UpdateFidelity } from "./UpdateFidelity";
import { FidelityData } from "../../entities/FidelityEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: FidelityData;
  let testInsance: UpdateFidelity;
  let updateFidelityRepository: MockProxy<UpdateFidelityRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateFidelityRepository = mock();
    fakeQuery = { fields: { name: "Test Fidelity", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Fidelity",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateFidelityRepository.updateFidelity.mockResolvedValue(fakeFidelityEntity);
  });

  beforeEach(() => {
    testInsance = updateFidelity(updateFidelityRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateFidelity of UpdateFidelityRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateFidelityRepository.updateFidelity).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateFidelityRepository.updateFidelity).toHaveBeenCalledTimes(1);
  });

  it("should return a fidelity on success", async () => {
    const fidelity = await testInsance(fakeQuery, fakeEntity);
    expect(fidelity).toEqual(fakeFidelityEntity);
  });

  it("should return null if UpdateFidelityRepository returns null", async () => {
    updateFidelityRepository.updateFidelity.mockResolvedValueOnce(null);
    const fidelity = await testInsance(fakeQuery, fakeEntity);
    expect(fidelity).toBeNull();
  });

  it("should rethrow if updateFidelity of UpdateFidelityRepository throws", async () => {
    updateFidelityRepository.updateFidelity.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
