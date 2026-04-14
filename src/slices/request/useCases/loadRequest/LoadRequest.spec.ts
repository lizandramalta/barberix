import { Query } from "@/application/types";
import { fakeRequestEntity } from "@slices/request/entities/RequestEntity.spec";
import { LoadRequestRepository } from "@slices/request/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRequest, LoadRequest } from "./LoadRequest";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRequest;
  let loadRequestRepository: MockProxy<LoadRequestRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRequestRepository = mock();
    fakeQuery = { fields: { name: "Test Request", options: {} } };
    loadRequestRepository.loadRequest.mockResolvedValue(fakeRequestEntity);
  });

  beforeEach(() => {
    testInsance = loadRequest(loadRequestRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRequest of LoadRequestRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRequestRepository.loadRequest).toHaveBeenCalledWith(fakeQuery);
    expect(loadRequestRepository.loadRequest).toHaveBeenCalledTimes(1);
  });

  it("should return a request on success", async () => {
    const request = await testInsance(fakeQuery);
    expect(request).toEqual(fakeRequestEntity);
  });

  it("should return null if LoadRequestRepository returns null", async () => {
    loadRequestRepository.loadRequest.mockResolvedValueOnce(null);
    const request = await testInsance(fakeQuery);
    expect(request).toBeNull();
  });

  it("should rethrow if loadRequest of LoadRequestRepository throws", async () => {
    loadRequestRepository.loadRequest.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
