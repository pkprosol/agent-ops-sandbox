import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { classifyStreak, countConsecutive } from "./streak.js";

function json(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

/** Pure request handler — exported so tests can drive it without env coupling. */
export function handle(req: IncomingMessage, res: ServerResponse): void {
  const url = new URL(req.url ?? "/", "http://localhost");

  if (url.pathname === "/api/healthz") {
    return json(res, 200, { status: "ok" });
  }

  if (url.pathname === "/api/level") {
    const days = Number(url.searchParams.get("days"));
    try {
      return json(res, 200, { days, level: classifyStreak(days) });
    } catch (err) {
      // Loud failure: classifyStreak throws on bad input; surface it.
      return json(res, 400, { error: (err as Error).message });
    }
  }

  if (url.pathname === "/api/streak") {
    const completed = (url.searchParams.get("completed") ?? "")
      .split(",")
      .filter(Boolean);
    const today =
      url.searchParams.get("today") ?? new Date().toISOString().slice(0, 10);
    try {
      const days = countConsecutive(completed, today);
      return json(res, 200, { days, level: classifyStreak(days) });
    } catch (err) {
      // Loud failure: surface the real reason, don't swallow it.
      return json(res, 400, { error: (err as Error).message });
    }
  }

  return json(res, 404, { error: "not found" });
}

const port = Number(process.env.PORT ?? 3000);
if (process.env.NODE_ENV !== "test") {
  createServer(handle).listen(port, () => {
    console.log(`agent-ops-sandbox listening on :${port}`);
  });
}
