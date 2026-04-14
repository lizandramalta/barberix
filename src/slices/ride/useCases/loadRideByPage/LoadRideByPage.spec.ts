import { Query } from "@/application/types";
import { fakeRidePaginated } from "@slices/ride/entities/RideEntity.spec";
import { LoadRideByPageRepository } from "@slices/ride/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRideByPage, LoadRideByPage } from "./LoadRideByPage";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRideByPage;
  let loadRideByPageRepository: MockProxy<LoadRideByPageRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRideByPageRepository = mock();
    fakeQuery = { fields: { name: "Test Ride", options: {} } };
    loadRideByPageRepository.loadRideByPage.mockResolvedValue(
      fakeRidePaginated
    );
  });

  beforeEach(() => {
    testInsance = loadRideByPage(loadRideByPageRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRideByPage of LoadRideByPageRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRideByPageRepository.loadRideByPage).toHaveBeenCalledWith(
      fakeQuery
    );
    expect(loadRideByPageRepository.loadRideByPage).toHaveBeenCalledTimes(1);
  });

  it("should return a ride on success", async () => {
    const ride = await testInsance(fakeQuery);
    expect(ride).toEqual(fakeRidePaginated);
  });

  it("should return null if LoadRideByPageRepository returns null", async () => {
    loadRideByPageRepository.loadRideByPage.mockResolvedValueOnce(null);
    const ride = await testInsance(fakeQuery);
    expect(ride).toBeNull();
  });

  it("should rethrow if loadRideByPage of LoadRideByPageRepository throws", async () => {
    loadRideByPageRepository.loadRideByPage.mockRejectedValueOnce(
      new Error("Test error")
    );
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
