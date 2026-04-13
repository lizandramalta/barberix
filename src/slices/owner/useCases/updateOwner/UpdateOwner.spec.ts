import { Query } from "@/application/types";
import { fakeOwnerEntity } from "@slices/owner/entities/OwnerEntity.spec";
import { UpdateOwnerRepository } from "@slices/owner/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateOwner, UpdateOwner } from "./UpdateOwner";
import { OwnerData } from "../../entities/OwnerEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: OwnerData;
  let testInsance: UpdateOwner;
  let updateOwnerRepository: MockProxy<UpdateOwnerRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateOwnerRepository = mock();
    fakeQuery = { fields: { name: "Test Owner", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Owner",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateOwnerRepository.updateOwner.mockResolvedValue(fakeOwnerEntity);
  });

  beforeEach(() => {
    testInsance = updateOwner(updateOwnerRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateOwner of UpdateOwnerRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateOwnerRepository.updateOwner).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateOwnerRepository.updateOwner).toHaveBeenCalledTimes(1);
  });

  it("should return a owner on success", async () => {
    const owner = await testInsance(fakeQuery, fakeEntity);
    expect(owner).toEqual(fakeOwnerEntity);
  });

  it("should return null if UpdateOwnerRepository returns null", async () => {
    updateOwnerRepository.updateOwner.mockResolvedValueOnce(null);
    const owner = await testInsance(fakeQuery, fakeEntity);
    expect(owner).toBeNull();
  });

  it("should rethrow if updateOwner of UpdateOwnerRepository throws", async () => {
    updateOwnerRepository.updateOwner.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
