import { Query } from "@/application/types";
import { fakeRideEntity } from "@slices/ride/entities/RideEntity.spec";
import { DeleteRideRepository } from "@slices/ride/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { deleteRide, DeleteRide } from "./DeleteRide";

describe("Test", () => {
  let fakeQuery: Query;
  let testInsance: DeleteRide;
  let deleteRideRepository: MockProxy<DeleteRideRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    deleteRideRepository = mock();
    fakeQuery = { fields: { name: "Test Ride", options: {} } };
    deleteRideRepository.deleteRide.mockResolvedValue(fakeRideEntity);
  });

  beforeEach(() => {
    testInsance = deleteRide(deleteRideRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call deleteRide of DeleteRideRepository with correct values", async () => {
    await testInsance(fakeQuery);
    expect(deleteRideRepository.deleteRide).toHaveBeenCalledWith(fakeQuery);
    expect(deleteRideRepository.deleteRide).toHaveBeenCalledTimes(1);
  });

  it("should return a ride on success", async () => {
    const ride = await testInsance(fakeQuery);
    expect(ride).toEqual(fakeRideEntity);
  });

  it("should return null if DeleteRideRepository returns null", async () => {
    deleteRideRepository.deleteRide.mockResolvedValueOnce(null);
    const ride = await testInsance(fakeQuery);
    expect(ride).toBeNull();
  });

  it("should rethrow if deleteRide of DeleteRideRepository throws", async () => {
    deleteRideRepository.deleteRide.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery)).rejects.toThrow("Test error");
  });
});
