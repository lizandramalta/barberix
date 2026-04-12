import sayHelloWorld from "@/server";

describe("sayHelloWorld", () => {
  test("should return the input message", () => {
    const message = "Hello, World!";
    const result = sayHelloWorld(message);
    expect(result).toBe(message);
  });
});
