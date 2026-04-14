import { Query } from "@/application/types";
import { fakeRequestEntity } from "@slices/request/entities/RequestEntity.spec";
import { DeleteRequestRepository } from "@slices/request/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteRequest, DeleteRequest } from "./DeleteRequest";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteRequest;
  let deleteRequestRepository: MockProxy<DeleteRequestRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteRequestRepository = mock();
    fakeQuery = { fields: { name: "Test Request", options: {} } };
    deleteRequestRepository.deleteRequest.mockResolvedValue(fakeRequestEntity);
  });

  beforeEach(() => {
    testInsance = deleteRequest(deleteRequestRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteRequest of DeleteRequestRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteRequestRepository.deleteRequest).toHaveBeenCalledWith(fakeQuery);
    expect(deleteRequestRepository.deleteRequest).toHaveBeenCalledTimes(1);
  });

  it("should return a request on success", async () => {
    const request = await testInsance(fakeQuery);
    expect(request).toEqual(fakeRequestEntity);
  });

  it("should return null if DeleteRequestRepository returns null", async () => {
    deleteRequestRepository.deleteRequest.mockResolvedValueOnce(null);
    const request = await testInsance(fakeQuery);
    expect(request).toBeNull();
  });

  it("should rethrow if deleteRequest of DeleteRequestRepository throws", async () => {
    deleteRequestRepository.deleteRequest.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
