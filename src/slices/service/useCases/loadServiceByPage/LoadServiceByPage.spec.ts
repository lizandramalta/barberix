import { Query } from "@/application/types";
import { fakeServicePaginated } from "@slices/service/entities/ServiceEntity.spec";
import { LoadServiceByPageRepository } from "@slices/service/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadServiceByPage, LoadServiceByPage } from "./LoadServiceByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadServiceByPage;
  let loadServiceByPageRepository: MockProxy<LoadServiceByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadServiceByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Service", options: {} } };
    loadServiceByPageRepository.loadServiceByPage.mockResolvedValue(
      fakeServicePaginated
    );
  });

  beforeEach(() => {
    testInsance = loadServiceByPage(loadServiceByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadServiceByPage of LoadServiceByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadServiceByPageRepository.loadServiceByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadServiceByPageRepository.loadServiceByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a service on success", async () => {
    const service = await testInsance(fakeQuery);
    expect(service).toEqual(fakeServicePaginated);
  });

  it("should return null if LoadServiceByPageRepository returns null", async () => {
    loadServiceByPageRepository.loadServiceByPage.mockResolvedValueOnce(null);
    const service = await testInsance(fakeQuery);
    expect(service).toBeNull();
  });

  it("should rethrow if loadServiceByPage of LoadServiceByPageRepository throws", async () => {
    loadServiceByPageRepository.loadServiceByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
