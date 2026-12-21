import { useState } from "react";
import { login } from "./session";
export default function Login({ destination }: { destination: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  return (
    <form
      className="panel mx-auto grid max-w-md gap-5"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        setBusy(true);
        try {
          await login(
            String(form.get("username")),
            String(form.get("password")),
          );
          location.replace(destination);
        } catch {
          setError(true);
          setBusy(false);
        }
      }}
    >
      <h2 className="text-xl font-bold">Sign in</h2>
      <p className="rounded-lg bg-indigo-50 p-3 text-sm text-indigo-900">
        Demo accounts: <b>user</b> or <b>admin</b>. Password: <b>demo</b>.
      </p>
      <label>
        Username
        <input autoComplete="username" name="username" required />
      </label>
      <label>
        Password
        <input
          type="password"
          autoComplete="current-password"
          name="password"
          required
        />
      </label>
      {error && (
        <p role="alert">
          Sign-in failed. Check your credentials and try again.
        </p>
      )}
      <button className="primary" disabled={busy}>
        Sign in
      </button>
    </form>
  );
}
