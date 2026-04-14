import { Query } from "@/application/types";
import { fakeAppointmentEntity } from "@slices/appointment/entities/AppointmentEntity.spec";
import { LoadAppointmentRepository } from "@slices/appointment/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadAppointment, LoadAppointment } from "./LoadAppointment";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadAppointment;
  let loadAppointmentRepository: MockProxy<LoadAppointmentRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadAppointmentRepository = mock();
    fakeQuery = { fields: { name: "Test Appointment", options: {} } };
    loadAppointmentRepository.loadAppointment.mockResolvedValue(fakeAppointmentEntity);
  });

  beforeEach(() => {
    testInsance = loadAppointment(loadAppointmentRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadAppointment of LoadAppointmentRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadAppointmentRepository.loadAppointment).toHaveBeenCalledWith(fakeQuery);
    expect(loadAppointmentRepository.loadAppointment).toHaveBeenCalledTimes(1);
  });

  it("should return a appointment on success", async () => {
    const appointment = await testInsance(fakeQuery);
    expect(appointment).toEqual(fakeAppointmentEntity);
  });

  it("should return null if LoadAppointmentRepository returns null", async () => {
    loadAppointmentRepository.loadAppointment.mockResolvedValueOnce(null);
    const appointment = await testInsance(fakeQuery);
    expect(appointment).toBeNull();
  });

  it("should rethrow if loadAppointment of LoadAppointmentRepository throws", async () => {
    loadAppointmentRepository.loadAppointment.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
