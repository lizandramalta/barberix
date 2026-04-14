import { AddAppointmentRepository } from "@/slices/appointment/repositories";
import { AppointmentEntity } from "@slices/appointment/entities/AppointmentEntity";
import { fakeAppointmentEntity } from "@slices/appointment/entities/AppointmentEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addAppointment, AddAppointment } from "./AddAppointment";

describe("Test", () => {
  let testInsance: AddAppointment;
  let addAppointmentRepository: MockProxy<AddAppointmentRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addAppointmentRepository = mock();
    addAppointmentRepository.addAppointment.mockResolvedValue(fakeAppointmentEntity);
  });

  beforeEach(() => {
    testInsance = addAppointment(addAppointmentRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addAppointment of AddAppointmentRepository with correct values", async () => {
    const appointment = { ...fakeAppointmentEntity, _id: undefined };

    await testInsance(appointment);
    expect(addAppointmentRepository.addAppointment).toHaveBeenCalledWith(
      new AppointmentEntity(appointment)
    );
    expect(addAppointmentRepository.addAppointment).toHaveBeenCalledTimes(1);
  });

  it("should return a appointment on success", async () => {
    const appointment = await testInsance(fakeAppointmentEntity);
    expect(appointment).toEqual(fakeAppointmentEntity);
  });

  it("should return null if AddAppointmentRepository returns null", async () => {
    addAppointmentRepository.addAppointment.mockResolvedValueOnce(null);
    const appointment = await testInsance(fakeAppointmentEntity);
    expect(appointment).toBeNull();
  });

  it("should rethrow if addAppointment of AddAppointmentRepository throws", async () => {
    addAppointmentRepository.addAppointment.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeAppointmentEntity)).rejects.toThrow("Test error");
  });
});
