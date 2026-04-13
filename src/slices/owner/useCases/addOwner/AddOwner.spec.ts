import { AddOwnerRepository } from "@/slices/owner/repositories";
import { OwnerEntity } from "@slices/owner/entities/OwnerEntity";
import { fakeOwnerEntity } from "@slices/owner/entities/OwnerEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addOwner, AddOwner } from "./AddOwner";

describe("Test", () => {
  let testInsance: AddOwner;
  let addOwnerRepository: MockProxy<AddOwnerRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addOwnerRepository = mock();
    addOwnerRepository.addOwner.mockResolvedValue(fakeOwnerEntity);
  });

  beforeEach(() => {
    testInsance = addOwner(addOwnerRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addOwner of AddOwnerRepository with correct values", async () => {
    const owner = { ...fakeOwnerEntity, _id: undefined };

    await testInsance(owner);
    expect(addOwnerRepository.addOwner).toHaveBeenCalledWith(
      new OwnerEntity(owner)
    );
    expect(addOwnerRepository.addOwner).toHaveBeenCalledTimes(1);
  });

  it("should return a owner on success", async () => {
    const owner = await testInsance(fakeOwnerEntity);
    expect(owner).toEqual(fakeOwnerEntity);
  });

  it("should return null if AddOwnerRepository returns null", async () => {
    addOwnerRepository.addOwner.mockResolvedValueOnce(null);
    const owner = await testInsance(fakeOwnerEntity);
    expect(owner).toBeNull();
  });

  it("should rethrow if addOwner of AddOwnerRepository throws", async () => {
    addOwnerRepository.addOwner.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeOwnerEntity)).rejects.toThrow("Test error");
  });
});
