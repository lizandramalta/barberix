import { Query } from "@/application/types";
import { fakeClientEntity } from "@slices/client/entities/ClientEntity.spec";
import { LoadClientRepository } from "@slices/client/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadClient, LoadClient } from "./LoadClient";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadClient;
  let loadClientRepository: MockProxy<LoadClientRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadClientRepository = mock();
    fakeQuery = { fields: { name: "Test Client", options: {} } };
    loadClientRepository.loadClient.mockResolvedValue(fakeClientEntity);
  });

  beforeEach(() => {
    testInsance = loadClient(loadClientRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadClient of LoadClientRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadClientRepository.loadClient).toHaveBeenCalledWith(fakeQuery);
    expect(loadClientRepository.loadClient).toHaveBeenCalledTimes(1);
  });

  it("should return a client on success", async () => {
    const client = await testInsance(fakeQuery);
    expect(client).toEqual(fakeClientEntity);
  });

  it("should return null if LoadClientRepository returns null", async () => {
    loadClientRepository.loadClient.mockResolvedValueOnce(null);
    const client = await testInsance(fakeQuery);
    expect(client).toBeNull();
  });

  it("should rethrow if loadClient of LoadClientRepository throws", async () => {
    loadClientRepository.loadClient.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
