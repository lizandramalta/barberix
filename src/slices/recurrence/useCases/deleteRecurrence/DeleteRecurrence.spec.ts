import { Query } from "@/application/types";
import { fakeRecurrenceEntity } from "@slices/recurrence/entities/RecurrenceEntity.spec";
import { DeleteRecurrenceRepository } from "@slices/recurrence/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteRecurrence, DeleteRecurrence } from "./DeleteRecurrence";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteRecurrence;
  let deleteRecurrenceRepository: MockProxy<DeleteRecurrenceRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteRecurrenceRepository = mock();
    fakeQuery = { fields: { name: "Test Recurrence", options: {} } };
    deleteRecurrenceRepository.deleteRecurrence.mockResolvedValue(fakeRecurrenceEntity);
  });

  beforeEach(() => {
    testInsance = deleteRecurrence(deleteRecurrenceRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteRecurrence of DeleteRecurrenceRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteRecurrenceRepository.deleteRecurrence).toHaveBeenCalledWith(fakeQuery);
    expect(deleteRecurrenceRepository.deleteRecurrence).toHaveBeenCalledTimes(1);
  });

  it("should return a recurrence on success", async () => {
    const recurrence = await testInsance(fakeQuery);
    expect(recurrence).toEqual(fakeRecurrenceEntity);
  });

  it("should return null if DeleteRecurrenceRepository returns null", async () => {
    deleteRecurrenceRepository.deleteRecurrence.mockResolvedValueOnce(null);
    const recurrence = await testInsance(fakeQuery);
    expect(recurrence).toBeNull();
  });

  it("should rethrow if deleteRecurrence of DeleteRecurrenceRepository throws", async () => {
    deleteRecurrenceRepository.deleteRecurrence.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
