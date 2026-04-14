import { Query } from "@/application/types";
import { fakeRecurrencePaginated } from "@slices/recurrence/entities/RecurrenceEntity.spec";
import { LoadRecurrenceByPageRepository } from "@slices/recurrence/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRecurrenceByPage, LoadRecurrenceByPage } from "./LoadRecurrenceByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRecurrenceByPage;
  let loadRecurrenceByPageRepository: MockProxy<LoadRecurrenceByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRecurrenceByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Recurrence", options: {} } };
    loadRecurrenceByPageRepository.loadRecurrenceByPage.mockResolvedValue(
      fakeRecurrencePaginated
    );
  });

  beforeEach(() => {
    testInsance = loadRecurrenceByPage(loadRecurrenceByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRecurrenceByPage of LoadRecurrenceByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRecurrenceByPageRepository.loadRecurrenceByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadRecurrenceByPageRepository.loadRecurrenceByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a recurrence on success", async () => {
    const recurrence = await testInsance(fakeQuery);
    expect(recurrence).toEqual(fakeRecurrencePaginated);
  });

  it("should return null if LoadRecurrenceByPageRepository returns null", async () => {
    loadRecurrenceByPageRepository.loadRecurrenceByPage.mockResolvedValueOnce(null);
    const recurrence = await testInsance(fakeQuery);
    expect(recurrence).toBeNull();
  });

  it("should rethrow if loadRecurrenceByPage of LoadRecurrenceByPageRepository throws", async () => {
    loadRecurrenceByPageRepository.loadRecurrenceByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
