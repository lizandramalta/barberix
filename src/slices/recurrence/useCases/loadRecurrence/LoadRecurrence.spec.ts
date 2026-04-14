import { Query } from "@/application/types";
import { fakeRecurrenceEntity } from "@slices/recurrence/entities/RecurrenceEntity.spec";
import { LoadRecurrenceRepository } from "@slices/recurrence/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRecurrence, LoadRecurrence } from "./LoadRecurrence";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRecurrence;
  let loadRecurrenceRepository: MockProxy<LoadRecurrenceRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRecurrenceRepository = mock();
    fakeQuery = { fields: { name: "Test Recurrence", options: {} } };
    loadRecurrenceRepository.loadRecurrence.mockResolvedValue(fakeRecurrenceEntity);
  });

  beforeEach(() => {
    testInsance = loadRecurrence(loadRecurrenceRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRecurrence of LoadRecurrenceRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRecurrenceRepository.loadRecurrence).toHaveBeenCalledWith(fakeQuery);
    expect(loadRecurrenceRepository.loadRecurrence).toHaveBeenCalledTimes(1);
  });

  it("should return a recurrence on success", async () => {
    const recurrence = await testInsance(fakeQuery);
    expect(recurrence).toEqual(fakeRecurrenceEntity);
  });

  it("should return null if LoadRecurrenceRepository returns null", async () => {
    loadRecurrenceRepository.loadRecurrence.mockResolvedValueOnce(null);
    const recurrence = await testInsance(fakeQuery);
    expect(recurrence).toBeNull();
  });

  it("should rethrow if loadRecurrence of LoadRecurrenceRepository throws", async () => {
    loadRecurrenceRepository.loadRecurrence.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
