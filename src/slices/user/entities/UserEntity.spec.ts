import { UserData, UserEntity } from "./UserEntity";
import MockDate from "mockdate";

export const fakeUserEntity: UserData = {
  _id: "123",
  createdById: "123",
  name: "fakeUserEntity",
  active: true,
  createdAt: new Date("2024-01-01T00:00:00.000Z"),
  updatedAt: new Date("2024-01-01T00:00:00.000Z"),
  email: "string",
  role: "client",
  confirmedEmail: false,
  sendedEmail: false,
  password: "string",
  cardId: "string",
  ownerId: "string",
  myOwnerId: "string",
  payDay: "string",
  photoUrl: "string",
  cpf: "string",
  phone: "string",
  coord: { type: "Point", coordinates: [10, 10] },
  distance: 1,
  appointmentsTotal: 0,
  plan: "string",
  cnpj: "string",
  city: "string",
  uf: "string",
  address: "string",
  complement: "string",
  photoId: "string",
  cash: false,
  creditcard: false,
  debitcard: false,
  transferbank: false,
  cheque: false,
  pix: false,
  nextPlan: "string",
  addresses: [],
  clientId: "string",
};

export const fakeUserPaginated = {
  users: [
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
    fakeUserEntity,
  ],
  total: 11,
};

describe("User", () => {
  beforeAll(() => {
    MockDate.set("2024-01-01T00:00:00.000Z");
  });

  afterAll(() => {
    MockDate.reset();
  });

  it("can be created", () => {
    const obj = new UserEntity(fakeUserEntity);
    expect(obj).toBeTruthy();
    expect(obj).toEqual({
      ...fakeUserEntity,
      _id: undefined,
      active: true,
      createdAt: new Date("2024-01-01T00:00:00.000Z"),
      updatedAt: new Date("2024-01-01T00:00:00.000Z"),
    });
  });
});
