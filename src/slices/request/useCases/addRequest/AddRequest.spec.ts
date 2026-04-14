import { AddRequestRepository } from "@/slices/request/repositories";
import { RequestEntity } from "@slices/request/entities/RequestEntity";
import { fakeRequestEntity } from "@slices/request/entities/RequestEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addRequest, AddRequest } from "./AddRequest";

describe("Test", () => {
  let testInsance: AddRequest;
  let addRequestRepository: MockProxy<AddRequestRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addRequestRepository = mock();
    addRequestRepository.addRequest.mockResolvedValue(fakeRequestEntity);
  });

  beforeEach(() => {
    testInsance = addRequest(addRequestRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addRequest of AddRequestRepository with correct values", async () => {
    const request = { ...fakeRequestEntity, _id: undefined };

    await testInsance(request);
    expect(addRequestRepository.addRequest).toHaveBeenCalledWith(
      new RequestEntity(request)
    );
    expect(addRequestRepository.addRequest).toHaveBeenCalledTimes(1);
  });

  it("should return a request on success", async () => {
    const request = await testInsance(fakeRequestEntity);
    expect(request).toEqual(fakeRequestEntity);
  });

  it("should return null if AddRequestRepository returns null", async () => {
    addRequestRepository.addRequest.mockResolvedValueOnce(null);
    const request = await testInsance(fakeRequestEntity);
    expect(request).toBeNull();
  });

  it("should rethrow if addRequest of AddRequestRepository throws", async () => {
    addRequestRepository.addRequest.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeRequestEntity)).rejects.toThrow("Test error");
  });
});
