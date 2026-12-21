import { useEffect, useState } from "react";
import { highlight, scheduleSearch, type Product } from "./productSearch";
function Match({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded bg-amber-200">
        {part}
      </mark>
    ) : (
      part
    ),
  );
}
export default function Search() {
  const [query, setQuery] = useState("");
  const [attempt, retry] = useState(0);
  const [results, setResults] = useState<Product[] | "loading" | "error">(
    "loading",
  );
  const term = query.trim();
  useEffect(() => {
    if (term)
      return scheduleSearch(term, setResults, () => setResults("error"));
  }, [term, attempt]);
  return (
    <section className="panel max-w-3xl">
      <label>
        Search products
        <input
          type="search"
          value={query}
          placeholder="Try phone or watch"
          onChange={(e) => {
            if (term !== e.target.value.trim()) setResults("loading");
            setQuery(e.target.value);
          }}
        />
      </label>
      <div aria-live="polite" className="mt-5 text-slate-500">
        {!term ? (
          "Enter a product name to start searching."
        ) : results === "loading" ? (
          "Searching..."
        ) : results === "error" ? (
          <p role="alert">
            Could not load products.{" "}
            <button
              onClick={() => {
                setResults("loading");
                retry(attempt + 1);
              }}
            >
              Retry
            </button>
          </p>
        ) : !results.length ? (
          <p>No results for '{term}'</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {results.map((item) => (
              <li className="py-4" key={item.id}>
                <h2 className="mb-1 font-semibold text-slate-900">
                  <Match text={item.title} query={term} />
                </h2>
                <p className="text-sm">
                  <Match text={item.description} query={term} />
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
