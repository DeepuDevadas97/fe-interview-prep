import { expect, it, vi, afterEach } from "vitest";
import { get, login } from "./session";
afterEach(() => {
  vi.unstubAllGlobals();
});
it("recovers three expired requests with one refresh and retries each once", async () => {
  let count = 0,
    expired = 0;
  vi.stubGlobal("fetch", async (url: string, options: RequestInit) => {
    if (url === "/api/login") return Response.json({ access: "old" });
    if (url === "/api/refresh") {
      count++;
      return Response.json({ access: "new" });
    }
    if (new Headers(options.headers).get("Authorization") === "Bearer old") {
      expired++;
      if (url === "/api/orders")
        await new Promise((done) => setTimeout(done, 10));
      return new Response(null, { status: 401 });
    }
    return Response.json(url);
  });
  await login("admin", "demo");
  const results = await Promise.all([
    get("me"),
    get("orders"),
    get("admin/stats"),
  ]);
  expect(expired).toBe(3);
  expect(count).toBe(1);
  expect(results).toEqual(["/api/me", "/api/orders", "/api/admin/stats"]);
});
