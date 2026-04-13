import { Query } from "@/application/types";
import { fakeOwnerEntity } from "@slices/owner/entities/OwnerEntity.spec";
import { DeleteOwnerRepository } from "@slices/owner/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteOwner, DeleteOwner } from "./DeleteOwner";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteOwner;
  let deleteOwnerRepository: MockProxy<DeleteOwnerRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteOwnerRepository = mock();
    fakeQuery = { fields: { name: "Test Owner", options: {} } };
    deleteOwnerRepository.deleteOwner.mockResolvedValue(fakeOwnerEntity);
  });

  beforeEach(() => {
    testInsance = deleteOwner(deleteOwnerRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteOwner of DeleteOwnerRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteOwnerRepository.deleteOwner).toHaveBeenCalledWith(fakeQuery);
    expect(deleteOwnerRepository.deleteOwner).toHaveBeenCalledTimes(1);
  });

  it("should return a owner on success", async () => {
    const owner = await testInsance(fakeQuery);
    expect(owner).toEqual(fakeOwnerEntity);
  });

  it("should return null if DeleteOwnerRepository returns null", async () => {
    deleteOwnerRepository.deleteOwner.mockResolvedValueOnce(null);
    const owner = await testInsance(fakeQuery);
    expect(owner).toBeNull();
  });

  it("should rethrow if deleteOwner of DeleteOwnerRepository throws", async () => {
    deleteOwnerRepository.deleteOwner.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
