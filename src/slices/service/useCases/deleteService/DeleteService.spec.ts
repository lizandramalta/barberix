import { Query } from "@/application/types";
import { fakeServiceEntity } from "@slices/service/entities/ServiceEntity.spec";
import { DeleteServiceRepository } from "@slices/service/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteService, DeleteService } from "./DeleteService";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteService;
  let deleteServiceRepository: MockProxy<DeleteServiceRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteServiceRepository = mock();
    fakeQuery = { fields: { name: "Test Service", options: {} } };
    deleteServiceRepository.deleteService.mockResolvedValue(fakeServiceEntity);
  });

  beforeEach(() => {
    testInsance = deleteService(deleteServiceRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteService of DeleteServiceRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteServiceRepository.deleteService).toHaveBeenCalledWith(fakeQuery);
    expect(deleteServiceRepository.deleteService).toHaveBeenCalledTimes(1);
  });

  it("should return a service on success", async () => {
    const service = await testInsance(fakeQuery);
    expect(service).toEqual(fakeServiceEntity);
  });

  it("should return null if DeleteServiceRepository returns null", async () => {
    deleteServiceRepository.deleteService.mockResolvedValueOnce(null);
    const service = await testInsance(fakeQuery);
    expect(service).toBeNull();
  });

  it("should rethrow if deleteService of DeleteServiceRepository throws", async () => {
    deleteServiceRepository.deleteService.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
