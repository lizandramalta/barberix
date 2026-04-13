import { AddServiceRepository } from "@/slices/service/repositories";
import { ServiceEntity } from "@slices/service/entities/ServiceEntity";
import { fakeServiceEntity } from "@slices/service/entities/ServiceEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addService, AddService } from "./AddService";

describe("Test", () => {
  let testInsance: AddService;
  let addServiceRepository: MockProxy<AddServiceRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addServiceRepository = mock();
    addServiceRepository.addService.mockResolvedValue(fakeServiceEntity);
  });

  beforeEach(() => {
    testInsance = addService(addServiceRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addService of AddServiceRepository with correct values", async () => {
    const service = { ...fakeServiceEntity, _id: undefined };

    await testInsance(service);
    expect(addServiceRepository.addService).toHaveBeenCalledWith(
      new ServiceEntity(service)
    );
    expect(addServiceRepository.addService).toHaveBeenCalledTimes(1);
  });

  it("should return a service on success", async () => {
    const service = await testInsance(fakeServiceEntity);
    expect(service).toEqual(fakeServiceEntity);
  });

  it("should return null if AddServiceRepository returns null", async () => {
    addServiceRepository.addService.mockResolvedValueOnce(null);
    const service = await testInsance(fakeServiceEntity);
    expect(service).toBeNull();
  });

  it("should rethrow if addService of AddServiceRepository throws", async () => {
    addServiceRepository.addService.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeServiceEntity)).rejects.toThrow("Test error");
  });
});
