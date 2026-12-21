import { randomUUID } from "node:crypto";
import type { Connect } from "vite";
type Session = { role: string; expires: number; access: string; until: number };
const sessions = new Map<string, Session>();
export const mockApi: Connect.NextHandleFunction = async (req, res, next) => {
  const path = req.url;
  if (!path?.startsWith("/api/")) return next();
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  function reply(status: number, data: unknown) {
    res.statusCode = status;
    res.end(JSON.stringify(data));
  }
  const now = Date.now();
  for (const [id, item] of sessions)
    if (item.expires <= now) sessions.delete(id);
  const key =
    req.headers.cookie?.match(/(?:^|; )labRefresh=([^;]+)/)?.[1] ?? "";
  const session = sessions.get(key);
  function issue(item: Session) {
    item.access = randomUUID();
    item.until = Date.now() + 30000;
    reply(200, { access: item.access, role: item.role });
  }
  const cookie = "; HttpOnly; SameSite=Strict; Path=/api";
  if (req.method === "POST" && path === "/api/logout") {
    sessions.delete(key);
    res.setHeader("Set-Cookie", "labRefresh=; Max-Age=0" + cookie);
    return reply(200, {});
  }
  if (req.method === "POST" && path === "/api/login") {
    let body = "";
    for await (const chunk of req) body += chunk;
    let credentials;
    try {
      credentials = JSON.parse(body);
    } catch {
      return reply(400, {});
    }
    const role = credentials?.username;
    if (!["admin", "user"].includes(role) || credentials.password !== "demo")
      return reply(401, {});
    sessions.delete(key);
    const id = randomUUID();
    const item = { role, expires: Date.now() + 600000, access: "", until: 0 };
    sessions.set(id, item);
    res.setHeader("Set-Cookie", "labRefresh=" + id + "; Max-Age=600" + cookie);
    return issue(item);
  }
  if (!session) return reply(401, {});
  if (path === "/api/refresh" && req.method === "POST") return issue(session);
  if (
    session.until <= now ||
    req.headers.authorization !== "Bearer " + session.access
  )
    return reply(401, {});
  if (path === "/api/me")
    return reply(200, {
      name: session.role === "admin" ? "Alex Morgan" : "Sam Chen",
    });
  if (path === "/api/orders")
    return reply(200, ["Wireless keyboard", "USB-C hub", "Monitor stand"]);
  if (path === "/api/admin/stats")
    return session.role === "admin"
      ? reply(200, { customers: 640 })
      : reply(403, {});
  reply(404, {});
};
