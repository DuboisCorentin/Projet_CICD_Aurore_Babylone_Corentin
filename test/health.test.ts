import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../src/server.js";

describe("GET /health", () => {
  it("répond 200 avec status ok", async () => {
    const res = await request(app).get("/health"); // on ne lance pas app.listen ici car on a mis une condition NODE_ENV !== "test". Et Vitest met justement NODE_ENV à test

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
    expect(res.body).toHaveProperty("version");
  });
});

describe("GET /", () => {
  it("sert l'interface HTML", async () => {
    const res = await request(app).get("/"); // on ne lance pas app.listen ici car on a mis une condition NODE_ENV !== "test". Et Vitest met justement NODE_ENV à test

    expect(res.status).toBe(200);
    expect(res.headers["content-type"]).toContain("text/html");
  });
});