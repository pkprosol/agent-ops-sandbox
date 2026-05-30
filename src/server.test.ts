import { afterAll, beforeAll, expect, test } from "vitest";
import { createServer, type Server } from "node:http";
import { handle } from "./server.js";

let server: Server;
let base: string;

beforeAll(async () => {
  server = createServer(handle);
  await new Promise<void>((resolve) => server.listen(0, resolve));
  const addr = server.address();
  const port = typeof addr === "object" && addr ? addr.port : 0;
  base = `http://localhost:${port}`;
});

afterAll(() => {
  server.close();
});

test("GET /api/healthz returns ok", async () => {
  const res = await fetch(`${base}/api/healthz`);
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ status: "ok" });
});

test("GET /api/streak computes days and level", async () => {
  const res = await fetch(
    `${base}/api/streak?completed=2026-05-30,2026-05-29,2026-05-28&today=2026-05-30`,
  );
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ days: 3, level: "building" });
});

test("GET /api/level classifies a day count", async () => {
  const res = await fetch(`${base}/api/level?days=10`);
  expect(res.status).toBe(200);
  expect(await res.json()).toEqual({ days: 10, level: "strong" });
});

test("GET /api/level rejects bad input loudly", async () => {
  const res = await fetch(`${base}/api/level?days=-3`);
  expect(res.status).toBe(400);
  expect(await res.json()).toHaveProperty("error");
});

test("unknown route 404s", async () => {
  const res = await fetch(`${base}/nope`);
  expect(res.status).toBe(404);
});
