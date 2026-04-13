import { Query } from "@/application/types";
import { fakeClientEntity } from "@slices/client/entities/ClientEntity.spec";
import { UpdateClientRepository } from "@slices/client/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateClient, UpdateClient } from "./UpdateClient";
import { ClientData } from "../../entities/ClientEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: ClientData;
  let testInsance: UpdateClient;
  let updateClientRepository: MockProxy<UpdateClientRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateClientRepository = mock();
    fakeQuery = { fields: { name: "Test Client", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Client",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateClientRepository.updateClient.mockResolvedValue(fakeClientEntity);
  });

  beforeEach(() => {
    testInsance = updateClient(updateClientRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateClient of UpdateClientRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateClientRepository.updateClient).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateClientRepository.updateClient).toHaveBeenCalledTimes(1);
  });

  it("should return a client on success", async () => {
    const client = await testInsance(fakeQuery, fakeEntity);
    expect(client).toEqual(fakeClientEntity);
  });

  it("should return null if UpdateClientRepository returns null", async () => {
    updateClientRepository.updateClient.mockResolvedValueOnce(null);
    const client = await testInsance(fakeQuery, fakeEntity);
    expect(client).toBeNull();
  });

  it("should rethrow if updateClient of UpdateClientRepository throws", async () => {
    updateClientRepository.updateClient.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
