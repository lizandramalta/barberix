import { Query } from "@/application/types";
import { fakeRecurrenceEntity } from "@slices/recurrence/entities/RecurrenceEntity.spec";
import { UpdateRecurrenceRepository } from "@slices/recurrence/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateRecurrence, UpdateRecurrence } from "./UpdateRecurrence";
import { RecurrenceData } from "../../entities/RecurrenceEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: RecurrenceData;
  let testInsance: UpdateRecurrence;
  let updateRecurrenceRepository: MockProxy<UpdateRecurrenceRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateRecurrenceRepository = mock();
    fakeQuery = { fields: { name: "Test Recurrence", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Recurrence",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateRecurrenceRepository.updateRecurrence.mockResolvedValue(fakeRecurrenceEntity);
  });

  beforeEach(() => {
    testInsance = updateRecurrence(updateRecurrenceRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateRecurrence of UpdateRecurrenceRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateRecurrenceRepository.updateRecurrence).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateRecurrenceRepository.updateRecurrence).toHaveBeenCalledTimes(1);
  });

  it("should return a recurrence on success", async () => {
    const recurrence = await testInsance(fakeQuery, fakeEntity);
    expect(recurrence).toEqual(fakeRecurrenceEntity);
  });

  it("should return null if UpdateRecurrenceRepository returns null", async () => {
    updateRecurrenceRepository.updateRecurrence.mockResolvedValueOnce(null);
    const recurrence = await testInsance(fakeQuery, fakeEntity);
    expect(recurrence).toBeNull();
  });

  it("should rethrow if updateRecurrence of UpdateRecurrenceRepository throws", async () => {
    updateRecurrenceRepository.updateRecurrence.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
