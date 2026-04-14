import { Query } from "@/application/types";
import { fakeRequestPaginated } from "@slices/request/entities/RequestEntity.spec";
import { LoadRequestByPageRepository } from "@slices/request/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRequestByPage, LoadRequestByPage } from "./LoadRequestByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRequestByPage;
  let loadRequestByPageRepository: MockProxy<LoadRequestByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRequestByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Request", options: {} } };
    loadRequestByPageRepository.loadRequestByPage.mockResolvedValue(
      fakeRequestPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadRequestByPage(loadRequestByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRequestByPage of LoadRequestByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRequestByPageRepository.loadRequestByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadRequestByPageRepository.loadRequestByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a request on success", async () => {
    const request = await testInsance(fakeQuery);
    expect(request).toEqual(fakeRequestPaginated);
  });

  it("should return null if LoadRequestByPageRepository returns null", async () => {
    loadRequestByPageRepository.loadRequestByPage.mockResolvedValueOnce(null);
    const request = await testInsance(fakeQuery);
    expect(request).toBeNull();
  });

  it("should rethrow if loadRequestByPage of LoadRequestByPageRepository throws", async () => {
    loadRequestByPageRepository.loadRequestByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
