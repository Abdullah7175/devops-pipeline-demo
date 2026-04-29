const request = require("supertest");
const app = require("../src/app");

describe("DevOps pipeline demo app", () => {
  test("GET / returns hello message", async () => {
    const response = await request(app).get("/");
    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("message");
  });

  test("GET /health returns ok", async () => {
    const response = await request(app).get("/health");
    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });
});
