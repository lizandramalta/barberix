import { Query } from "@/application/types";
import { fakeAppointmentEntity } from "@slices/appointment/entities/AppointmentEntity.spec";
import { DeleteAppointmentRepository } from "@slices/appointment/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteAppointment, DeleteAppointment } from "./DeleteAppointment";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteAppointment;
  let deleteAppointmentRepository: MockProxy<DeleteAppointmentRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteAppointmentRepository = mock();
    fakeQuery = { fields: { name: "Test Appointment", options: {} } };
    deleteAppointmentRepository.deleteAppointment.mockResolvedValue(fakeAppointmentEntity);
  });

  beforeEach(() => {
    testInsance = deleteAppointment(deleteAppointmentRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteAppointment of DeleteAppointmentRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteAppointmentRepository.deleteAppointment).toHaveBeenCalledWith(fakeQuery);
    expect(deleteAppointmentRepository.deleteAppointment).toHaveBeenCalledTimes(1);
  });

  it("should return a appointment on success", async () => {
    const appointment = await testInsance(fakeQuery);
    expect(appointment).toEqual(fakeAppointmentEntity);
  });

  it("should return null if DeleteAppointmentRepository returns null", async () => {
    deleteAppointmentRepository.deleteAppointment.mockResolvedValueOnce(null);
    const appointment = await testInsance(fakeQuery);
    expect(appointment).toBeNull();
  });

  it("should rethrow if deleteAppointment of DeleteAppointmentRepository throws", async () => {
    deleteAppointmentRepository.deleteAppointment.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
