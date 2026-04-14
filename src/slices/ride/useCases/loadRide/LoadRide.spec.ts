import { Query } from "@/application/types";
import { fakeRideEntity } from "@slices/ride/entities/RideEntity.spec";
import { LoadRideRepository } from "@slices/ride/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { loadRide, LoadRide } from "./LoadRide";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: LoadRide;
  let loadRideRepository: MockProxy<LoadRideRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    loadRideRepository = mock();
    fakeQuery = { fields: { name: "Test Ride", options: {} } };
    loadRideRepository.loadRide.mockResolvedValue(fakeRideEntity);
  });

  beforeEach(() => {
    testInsance = loadRide(loadRideRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call loadRide of LoadRideRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(loadRideRepository.loadRide).toHaveBeenCalledWith(fakeQuery);
    expect(loadRideRepository.loadRide).toHaveBeenCalledTimes(1);
  });

  it("should return a ride on success", async () => {
    const ride = await testInsance(fakeQuery);
    expect(ride).toEqual(fakeRideEntity);
  });

  it("should return null if LoadRideRepository returns null", async () => {
    loadRideRepository.loadRide.mockResolvedValueOnce(null);
    const ride = await testInsance(fakeQuery);
    expect(ride).toBeNull();
  });

  it("should rethrow if loadRide of LoadRideRepository throws", async () => {
    loadRideRepository.loadRide.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
