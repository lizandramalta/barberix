import { AddClientRepository } from "@/slices/client/repositories";
import { ClientEntity } from "@slices/client/entities/ClientEntity";
import { fakeClientEntity } from "@slices/client/entities/ClientEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addClient, AddClient } from "./AddClient";

describe("Test", () => {
  let testInsance: AddClient;
  let addClientRepository: MockProxy<AddClientRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addClientRepository = mock();
    addClientRepository.addClient.mockResolvedValue(fakeClientEntity);
  });

  beforeEach(() => {
    testInsance = addClient(addClientRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addClient of AddClientRepository with correct values", async () => {
    const client = { ...fakeClientEntity, _id: undefined };

    await testInsance(client);
    expect(addClientRepository.addClient).toHaveBeenCalledWith(
      new ClientEntity(client)
    );
    expect(addClientRepository.addClient).toHaveBeenCalledTimes(1);
  });

  it("should return a client on success", async () => {
    const client = await testInsance(fakeClientEntity);
    expect(client).toEqual(fakeClientEntity);
  });

  it("should return null if AddClientRepository returns null", async () => {
    addClientRepository.addClient.mockResolvedValueOnce(null);
    const client = await testInsance(fakeClientEntity);
    expect(client).toBeNull();
  });

  it("should rethrow if addClient of AddClientRepository throws", async () => {
    addClientRepository.addClient.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeClientEntity)).rejects.toThrow("Test error");
  });
});
