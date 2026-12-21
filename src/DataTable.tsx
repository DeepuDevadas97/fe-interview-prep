import { useEffect, useState, type Key } from "react";
import { tableView, nextSort, type Column } from "./tableView";
type Props<T> = { rows: T[]; columns: Column<T>[]; rowKey: (row: T) => Key };
export default function DataTable<T>({ rows, columns, rowKey }: Props<T>) {
  const [search, setSearch] = useState(location.search);
  useEffect(() => {
    const restore = () => setSearch(location.search);
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const params = new URLSearchParams(search);
  const { items, page, pages, filter, size, total, sort } = tableView(
    rows,
    columns,
    params,
  );
  function change(key: string, value: string) {
    if (key !== "page") params.delete("page");
    if (value) params.set(key, value);
    else params.delete(key);
    history.pushState(null, "", location.pathname + "?" + params);
    setSearch(location.search);
  }
  return (
    <section className="panel">
      <div className="mb-6 flex flex-wrap items-end gap-4">
        <label className="flex-1">
          Search
          <input
            type="search"
            placeholder="Search all columns"
            value={params.get("q") ?? ""}
            onChange={(e) => change("q", e.target.value)}
          />
        </label>
        {filter && (
          <label>
            {filter.title}
            <select
              value={params.get("filter") ?? ""}
              onChange={(e) => change("filter", e.target.value)}
            >
              <option value="">All</option>
              {Array.from(new Set(rows.map(filter.value))).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        )}
        <label>
          Rows per page
          <select value={size} onChange={(e) => change("size", e.target.value)}>
            {[10, 25, 50].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="overflow-auto">
        <table className="w-full text-left text-sm whitespace-nowrap">
          <thead className="bg-slate-50">
            <tr>
              {columns.map(({ title }) => {
                const direction =
                  sort === title
                    ? "ascending"
                    : sort === "-" + title
                      ? "descending"
                      : "none";
                return (
                  <th key={title} aria-sort={direction}>
                    <button
                      onClick={() => change("sort", nextSort(sort, title))}
                    >
                      {title}{" "}
                      <span aria-hidden>
                        {direction === "ascending"
                          ? "↑"
                          : direction === "descending"
                            ? "↓"
                            : "↕"}
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((row) => (
              <tr key={rowKey(row)} className="hover:bg-indigo-50">
                {columns.map((c) => (
                  <td className="p-3" key={c.title}>
                    {c.value(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!items.length && <p className="py-8 text-center">No matching rows</p>}
      <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-slate-500">
        <span>{total} results</span>
        <div>
          <button
            disabled={page === 1}
            onClick={() => change("page", String(page - 1))}
          >
            Previous
          </button>
          Page {page} of {pages}
          <button
            disabled={page === pages}
            onClick={() => change("page", String(page + 1))}
          >
            Next
          </button>
        </div>
      </footer>
    </section>
  );
}
