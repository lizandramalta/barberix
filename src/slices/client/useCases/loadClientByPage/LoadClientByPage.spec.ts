import { Query } from "@/application/types";
import { fakeClientPaginated } from "@slices/client/entities/ClientEntity.spec";
import { LoadClientByPageRepository } from "@slices/client/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadClientByPage, LoadClientByPage } from "./LoadClientByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadClientByPage;
  let loadClientByPageRepository: MockProxy<LoadClientByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadClientByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Client", options: {} } };
    loadClientByPageRepository.loadClientByPage.mockResolvedValue(
      fakeClientPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadClientByPage(loadClientByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadClientByPage of LoadClientByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadClientByPageRepository.loadClientByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadClientByPageRepository.loadClientByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a client on success", async () => {
    const client = await testInsance(fakeQuery);
    expect(client).toEqual(fakeClientPaginated);
  });

  it("should return null if LoadClientByPageRepository returns null", async () => {
    loadClientByPageRepository.loadClientByPage.mockResolvedValueOnce(null);
    const client = await testInsance(fakeQuery);
    expect(client).toBeNull();
  });

  it("should rethrow if loadClientByPage of LoadClientByPageRepository throws", async () => {
    loadClientByPageRepository.loadClientByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
