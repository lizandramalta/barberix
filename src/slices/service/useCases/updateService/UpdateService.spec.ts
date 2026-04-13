import { Query } from "@/application/types";
import { fakeServiceEntity } from "@slices/service/entities/ServiceEntity.spec";
import { UpdateServiceRepository } from "@slices/service/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateService, UpdateService } from "./UpdateService";
import { ServiceData } from "../../entities/ServiceEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: ServiceData;
  let testInsance: UpdateService;
  let updateServiceRepository: MockProxy<UpdateServiceRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateServiceRepository = mock();
    fakeQuery = { fields: { name: "Test Service", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Service",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateServiceRepository.updateService.mockResolvedValue(fakeServiceEntity);
  });

  beforeEach(() => {
    testInsance = updateService(updateServiceRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateService of UpdateServiceRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateServiceRepository.updateService).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateServiceRepository.updateService).toHaveBeenCalledTimes(1);
  });

  it("should return a service on success", async () => {
    const service = await testInsance(fakeQuery, fakeEntity);
    expect(service).toEqual(fakeServiceEntity);
  });

  it("should return null if UpdateServiceRepository returns null", async () => {
    updateServiceRepository.updateService.mockResolvedValueOnce(null);
    const service = await testInsance(fakeQuery, fakeEntity);
    expect(service).toBeNull();
  });

  it("should rethrow if updateService of UpdateServiceRepository throws", async () => {
    updateServiceRepository.updateService.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
