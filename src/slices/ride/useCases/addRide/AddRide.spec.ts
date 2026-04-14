import { AddRideRepository } from "@/slices/ride/repositories";
import { RideEntity } from "@slices/ride/entities/RideEntity";
import { fakeRideEntity } from "@slices/ride/entities/RideEntity.spec";
import { mock, MockProxy } from "jest-mock-extended";
import MockDate from "mockdate";
import { addRide, AddRide } from "./AddRide";

describe("Test", () => {
  let testInsance: AddRide;
  let addRideRepository: MockProxy<AddRideRepository>;

  beforeAll(async () => {
    MockDate.set("2024-01-01T00:00:00.000Z");
    addRideRepository = mock();
    addRideRepository.addRide.mockResolvedValue(fakeRideEntity);
  });

  beforeEach(() => {
    testInsance = addRide(addRideRepository);
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("should call addRide of AddRideRepository with correct values", async () => {
    const ride = { ...fakeRideEntity, _id: undefined };

    await testInsance(ride);
    expect(addRideRepository.addRide).toHaveBeenCalledWith(
      new RideEntity(ride)
    );
    expect(addRideRepository.addRide).toHaveBeenCalledTimes(1);
  });

  it("should return a ride on success", async () => {
    const ride = await testInsance(fakeRideEntity);
    expect(ride).toEqual(fakeRideEntity);
  });

  it("should return null if AddRideRepository returns null", async () => {
    addRideRepository.addRide.mockResolvedValueOnce(null);
    const ride = await testInsance(fakeRideEntity);
    expect(ride).toBeNull();
  });

  it("should rethrow if addRide of AddRideRepository throws", async () => {
    addRideRepository.addRide.mockRejectedValueOnce(new Error("Test error"));
    await expect(testInsance(fakeRideEntity)).rejects.toThrow("Test error");
  });
});
