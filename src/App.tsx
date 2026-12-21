import Account from "./Account";
import Directory from "./Directory";
import Wizard from "./Wizard";
import Search from "./Search";
import Todo from "./Todo";
import type { ComponentType } from "react";
const pages: [string, string, ComponentType][] = [
  ["/todo", "Todo App", Todo],
  ["/search", "Live Search", Search],
  ["/register", "Registration Wizard", Wizard],
  ["/table", "Data Table", Directory],
  ["/account", "Login & Session Handling", Account],
];
export default function App() {
  const [path, title, Page] = pages.find(
    ([url]) => location.pathname === url,
  ) ??
    pages[0] ?? ["", "Overview", () => null];
  return (
    <>
      <header className="bg-slate-950 text-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 p-5">
          <a
            href="/"
            className="flex items-center gap-3 font-bold tracking-tight"
          >
            <span className="rounded-lg bg-indigo-500 px-2 py-1 font-mono">
              &lt;/&gt;
            </span>
            Frontend Lab
          </a>
          <nav className="flex flex-wrap gap-1 text-sm">
            {pages.map(([url, label]) => (
              <a
                key={url}
                href={url}
                aria-current={url === path ? "page" : undefined}
                className="rounded-lg px-3 py-2 text-slate-300 hover:text-white aria-[current]:bg-white/15 aria-[current]:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-12">
        <p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-indigo-600">
          Exercise 0{pages.findIndex(([u]) => u === path) + 1}
        </p>
        <h1 className="mb-7 text-3xl font-bold tracking-tight">{title}</h1>
        <Page />
      </main>
    </>
  );
}
