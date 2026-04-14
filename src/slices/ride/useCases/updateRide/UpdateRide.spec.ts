import { Query } from "@/application/types";
import { fakeRideEntity } from "@slices/ride/entities/RideEntity.spec";
import { UpdateRideRepository } from "@slices/ride/repositories";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { updateRide, UpdateRide } from "./UpdateRide";
import { RideData } from "../../entities/RideEntity";

describe("Test", () => {
  let fakeQuery: Query;
  let fakeEntity: RideData;
  let testInsance: UpdateRide;
  let updateRideRepository: MockProxy<UpdateRideRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    updateRideRepository = mock();
    fakeQuery = { fields: { name: "Test Ride", options: {} } };
    fakeEntity = {
      _id: "any_id",
      createdById: "any_user_id",
      name: "Test Ride",
      active: true,
      description: "Test description",
      image: "test_image.jpg",
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    updateRideRepository.updateRide.mockResolvedValue(fakeRideEntity);
  });

  beforeEach(() => {
    testInsance = updateRide(updateRideRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call updateRide of UpdateRideRepository with correct values", async () => {
    await testInsance(fakeQuery, fakeEntity);
    expect(updateRideRepository.updateRide).toHaveBeenCalledWith(
      fakeQuery,
      fakeEntity
    );
    expect(updateRideRepository.updateRide).toHaveBeenCalledTimes(1);
  });

  it("should return a ride on success", async () => {
    const ride = await testInsance(fakeQuery, fakeEntity);
    expect(ride).toEqual(fakeRideEntity);
  });

  it("should return null if UpdateRideRepository returns null", async () => {
    updateRideRepository.updateRide.mockResolvedValueOnce(null);
    const ride = await testInsance(fakeQuery, fakeEntity);
    expect(ride).toBeNull();
  });

  it("should rethrow if updateRide of UpdateRideRepository throws", async () => {
    updateRideRepository.updateRide.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeQuery, fakeEntity)).rejects.toThrow("Test error");
  });
});
