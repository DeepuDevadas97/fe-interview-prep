export type Session = { access: string; role: "user" | "admin" };
export class SessionExpired extends Error {}
let current: Session | undefined;
let pending: Promise<Session> | undefined;
async function authenticate(path: string, body?: string): Promise<Session> {
  const response = await fetch("/api/" + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
  if (!response.ok) throw Error("Authentication failed");
  const session: Session = await response.json();
  current = session;
  return session;
}
export function login(username: string, password: string) {
  return authenticate("login", JSON.stringify({ username, password }));
}
export async function logout() {
  current = undefined;
  await fetch("/api/logout", { method: "POST" });
}
export function refresh() {
  pending ??= authenticate("refresh")
    .catch(() => {
      current = undefined;
      throw new SessionExpired();
    })
    .finally(() => {
      pending = undefined;
    });
  return pending;
}
export async function get<T>(path: string): Promise<T> {
  const send = (token: string) =>
    fetch("/api/" + path, { headers: { Authorization: "Bearer " + token } });
  const original = current?.access;
  let response = await send(original ?? "");
  if (response.status === 401) {
    // A later 401 may arrive after another request has already refreshed.
    if (current?.access === original) await refresh();
    if (!current) throw new SessionExpired();
    response = await send(current.access);
  }
  if (response.status === 401) throw new SessionExpired();
  if (!response.ok) throw Error("Request failed");
  return response.json();
}
