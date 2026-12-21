import { useState, useEffect } from "react";
import { SessionExpired, refresh, get, logout, type Session } from "./session";
import Login from "./Login";
const params = new URLSearchParams(location.search);
const admin = params.get("view") === "admin";
const destination = admin ? "/account?view=admin" : "/account";
const signIn = () =>
  location.replace(destination + (admin ? "&" : "?") + "login=1");
type Summary = { name: string; orders: string[]; customers?: number };
async function load() {
  const [profile, orders, stats] = await Promise.all([
    get<{ name: string }>("me"),
    get<string[]>("orders"),
    admin ? get<{ customers: number }>("admin/stats") : undefined,
  ]);
  return { name: profile.name, orders, customers: stats?.customers };
}
function Dashboard({ role }: { role: Session["role"] }) {
  const [data, setData] = useState<Summary>();
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState(false);
  function reload() {
    return load()
      .then(setData)
      .catch((error) => {
        if (error instanceof SessionExpired) signIn();
        else setError(true);
      })
      .finally(() => setBusy(false));
  }
  useEffect(() => {
    void reload();
  }, []);
  return (
    <section className="panel">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium capitalize text-indigo-700">
            {role} account
          </p>
          <h2 className="text-2xl font-semibold">{data?.name}</h2>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-indigo-700">
          {role === "admin" && (
            <a href={admin ? "/account" : "/account?view=admin"}>
              {admin ? "My account" : "Admin stats"}
            </a>
          )}
          <button
            disabled={busy}
            onClick={async () => {
              await logout();
              signIn();
            }}
          >
            Log out
          </button>
          <button
            className="primary"
            disabled={busy}
            onClick={() => {
              setBusy(true);
              setError(false);
              void reload();
            }}
          >
            {busy ? "Loading..." : "Reload data"}
          </button>
        </div>
      </div>
      {error && <p role="alert">Could not load data. Please retry.</p>}
      {admin && (
        <div className="my-6 rounded-xl bg-indigo-50 p-5 text-indigo-900">
          Total customers
          <strong className="block text-3xl">{data?.customers}</strong>
        </div>
      )}
      <h3 className="mt-6 font-semibold">Recent orders</h3>
      <ul className="divide-y divide-slate-100">
        {data?.orders.map((item) => (
          <li className="py-4 text-slate-600" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
export default function Account() {
  const [session, setSession] = useState<Session>();
  const login = params.has("login");
  useEffect(() => {
    if (login) return;
    refresh().then((s) => {
      if (admin && s.role !== "admin") location.replace("/account");
      else setSession(s);
    }, signIn);
  }, [login]);
  if (login) return <Login destination={destination} />;
  return session ? (
    <Dashboard role={session.role} />
  ) : (
    <p role="status">Restoring session...</p>
  );
}
