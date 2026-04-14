import { Query } from "@/application/types";
import { fakeRequestEntity } from "@slices/request/entities/RequestEntity.spec";
import { UpdateRequestRepository } from "@slices/request/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateRequest, UpdateRequest } from "./UpdateRequest";
import { RequestData } from "../../entities/RequestEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: RequestData;
  let testInsance: UpdateRequest;
  let updateRequestRepository: MockProxy<UpdateRequestRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateRequestRepository = mock();
    fakeQuery = { fields: { name: "Test Request", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Request",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateRequestRepository.updateRequest.mockResolvedValue(fakeRequestEntity);
  });

  beforeEach(() => {
    testInsance = updateRequest(updateRequestRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateRequest of UpdateRequestRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateRequestRepository.updateRequest).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateRequestRepository.updateRequest).toHaveBeenCalledTimes(1);
  });

  it("should return a request on success", async () => {
    const request = await testInsance(fakeQuery, fakeEntity);
    expect(request).toEqual(fakeRequestEntity);
  });

  it("should return null if UpdateRequestRepository returns null", async () => {
    updateRequestRepository.updateRequest.mockResolvedValueOnce(null);
    const request = await testInsance(fakeQuery, fakeEntity);
    expect(request).toBeNull();
  });

  it("should rethrow if updateRequest of UpdateRequestRepository throws", async () => {
    updateRequestRepository.updateRequest.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
