import { ClientEntity } from "./ClientEntity";
import MockDate from "mockdate";

export const fakeClientEntity = {
  _id: "123",
  createdById: "123",
  name: "fakeClientEntity",
  active: false,
  createdAt: new Date("2024-01-01T00:00:00.000Z"),
  updatedAt: new Date("2024-01-01T00:00:00.000Z"),
  cpf: "11111111111",
  userId: "fakeUserId",
  phone: "2323323232",
  ownerId: "fakeOwnerId",
  birthDate: new Date("2024-01-01T00:00:00.000Z"),
  appointmentsTotal: 2,
};
export const fakeClientPaginated = {
  total: 11,
  clients: [
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
    fakeClientEntity,
  ],
};

describe("Client", () => {
  beforeAll(async () => {
    MockDate.set(new Date("2024-01-01T00:00:00.000Z"));
  });
  afterAll(async () => {
    MockDate.reset();
  });
  it("can be created", () => {
    const obj = new ClientEntity(fakeClientEntity);
    expect(obj).toBeTruthy();
    expect(obj).toEqual({
      ...fakeClientEntity,
      _id: undefined,
      active: true,
      appointmentsTotal: 0,
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      updatedAt: new Date("2024-01-01T00:00:00.000Z"),
    });
  });
});
