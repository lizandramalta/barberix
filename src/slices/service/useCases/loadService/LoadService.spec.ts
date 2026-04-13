import { Query } from "@/application/types";
import { fakeServiceEntity } from "@slices/service/entities/ServiceEntity.spec";
import { LoadServiceRepository } from "@slices/service/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadService, LoadService } from "./LoadService";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadService;
  let loadServiceRepository: MockProxy<LoadServiceRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadServiceRepository = mock();
    fakeQuery = { fields: { name: "Test Service", options: {} } };
    loadServiceRepository.loadService.mockResolvedValue(fakeServiceEntity);
  });

  beforeEach(() => {
    testInsance = loadService(loadServiceRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadService of LoadServiceRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadServiceRepository.loadService).toHaveBeenCalledWith(fakeQuery);
    expect(loadServiceRepository.loadService).toHaveBeenCalledTimes(1);
  });

  it("should return a service on success", async () => {
    const service = await testInsance(fakeQuery);
    expect(service).toEqual(fakeServiceEntity);
  });

  it("should return null if LoadServiceRepository returns null", async () => {
    loadServiceRepository.loadService.mockResolvedValueOnce(null);
    const service = await testInsance(fakeQuery);
    expect(service).toBeNull();
  });

  it("should rethrow if loadService of LoadServiceRepository throws", async () => {
    loadServiceRepository.loadService.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
