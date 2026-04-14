import { AddRecurrenceRepository } from "@/slices/recurrence/repositories";
import { RecurrenceEntity } from "@slices/recurrence/entities/RecurrenceEntity";
import { fakeRecurrenceEntity } from "@slices/recurrence/entities/RecurrenceEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addRecurrence, AddRecurrence } from "./AddRecurrence";

describe("Test", () => {
  let testInsance: AddRecurrence;
  let addRecurrenceRepository: MockProxy<AddRecurrenceRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addRecurrenceRepository = mock();
    addRecurrenceRepository.addRecurrence.mockResolvedValue(fakeRecurrenceEntity);
  });

  beforeEach(() => {
    testInsance = addRecurrence(addRecurrenceRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addRecurrence of AddRecurrenceRepository with correct values", async () => {
    const recurrence = { ...fakeRecurrenceEntity, _id: undefined };

    await testInsance(recurrence);
    expect(addRecurrenceRepository.addRecurrence).toHaveBeenCalledWith(
      new RecurrenceEntity(recurrence)
    );
    expect(addRecurrenceRepository.addRecurrence).toHaveBeenCalledTimes(1);
  });

  it("should return a recurrence on success", async () => {
    const recurrence = await testInsance(fakeRecurrenceEntity);
    expect(recurrence).toEqual(fakeRecurrenceEntity);
  });

  it("should return null if AddRecurrenceRepository returns null", async () => {
    addRecurrenceRepository.addRecurrence.mockResolvedValueOnce(null);
    const recurrence = await testInsance(fakeRecurrenceEntity);
    expect(recurrence).toBeNull();
  });

  it("should rethrow if addRecurrence of AddRecurrenceRepository throws", async () => {
    addRecurrenceRepository.addRecurrence.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeRecurrenceEntity)).rejects.toThrow("Test error");
  });
});
