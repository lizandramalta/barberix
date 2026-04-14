import { Query } from "@/application/types";
import { fakeAppointmentPaginated } from "@slices/appointment/entities/AppointmentEntity.spec";
import { LoadAppointmentByPageRepository } from "@slices/appointment/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadAppointmentByPage, LoadAppointmentByPage } from "./LoadAppointmentByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadAppointmentByPage;
  let loadAppointmentByPageRepository: MockProxy<LoadAppointmentByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadAppointmentByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Appointment", options: {} } };
    loadAppointmentByPageRepository.loadAppointmentByPage.mockResolvedValue(
      fakeAppointmentPaginated
    );
  });

  beforeEach(() => {
    testInsance = loadAppointmentByPage(loadAppointmentByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadAppointmentByPage of LoadAppointmentByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadAppointmentByPageRepository.loadAppointmentByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadAppointmentByPageRepository.loadAppointmentByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a appointment on success", async () => {
    const appointment = await testInsance(fakeQuery);
    expect(appointment).toEqual(fakeAppointmentPaginated);
  });

  it("should return null if LoadAppointmentByPageRepository returns null", async () => {
    loadAppointmentByPageRepository.loadAppointmentByPage.mockResolvedValueOnce(null);
    const appointment = await testInsance(fakeQuery);
    expect(appointment).toBeNull();
  });

  it("should rethrow if loadAppointmentByPage of LoadAppointmentByPageRepository throws", async () => {
    loadAppointmentByPageRepository.loadAppointmentByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
