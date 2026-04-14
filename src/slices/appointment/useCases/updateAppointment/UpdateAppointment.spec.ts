import { Query } from "@/application/types";
import { fakeAppointmentEntity } from "@slices/appointment/entities/AppointmentEntity.spec";
import { UpdateAppointmentRepository } from "@slices/appointment/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateAppointment, UpdateAppointment } from "./UpdateAppointment";
import { AppointmentData } from "../../entities/AppointmentEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: AppointmentData;
  let testInsance: UpdateAppointment;
  let updateAppointmentRepository: MockProxy<UpdateAppointmentRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateAppointmentRepository = mock();
    fakeQuery = { fields: { name: "Test Appointment", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Appointment",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateAppointmentRepository.updateAppointment.mockResolvedValue(fakeAppointmentEntity);
  });

  beforeEach(() => {
    testInsance = updateAppointment(updateAppointmentRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateAppointment of UpdateAppointmentRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateAppointmentRepository.updateAppointment).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateAppointmentRepository.updateAppointment).toHaveBeenCalledTimes(1);
  });

  it("should return a appointment on success", async () => {
    const appointment = await testInsance(fakeQuery, fakeEntity);
    expect(appointment).toEqual(fakeAppointmentEntity);
  });

  it("should return null if UpdateAppointmentRepository returns null", async () => {
    updateAppointmentRepository.updateAppointment.mockResolvedValueOnce(null);
    const appointment = await testInsance(fakeQuery, fakeEntity);
    expect(appointment).toBeNull();
  });

  it("should rethrow if updateAppointment of UpdateAppointmentRepository throws", async () => {
    updateAppointmentRepository.updateAppointment.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
