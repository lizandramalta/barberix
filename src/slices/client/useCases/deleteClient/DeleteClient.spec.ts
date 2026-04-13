import { Query } from "@/application/types";
import { fakeClientEntity } from "@slices/client/entities/ClientEntity.spec";
import { DeleteClientRepository } from "@slices/client/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteClient, DeleteClient } from "./DeleteClient";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteClient;
  let deleteClientRepository: MockProxy<DeleteClientRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteClientRepository = mock();
    fakeQuery = { fields: { name: "Test Client", options: {} } };
    deleteClientRepository.deleteClient.mockResolvedValue(fakeClientEntity);
  });

  beforeEach(() => {
    testInsance = deleteClient(deleteClientRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteClient of DeleteClientRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteClientRepository.deleteClient).toHaveBeenCalledWith(fakeQuery);
    expect(deleteClientRepository.deleteClient).toHaveBeenCalledTimes(1);
  });

  it("should return a client on success", async () => {
    const client = await testInsance(fakeQuery);
    expect(client).toEqual(fakeClientEntity);
  });

  it("should return null if DeleteClientRepository returns null", async () => {
    deleteClientRepository.deleteClient.mockResolvedValueOnce(null);
    const client = await testInsance(fakeQuery);
    expect(client).toBeNull();
  });

  it("should rethrow if deleteClient of DeleteClientRepository throws", async () => {
    deleteClientRepository.deleteClient.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
