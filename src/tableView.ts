export type Column<T> = {
  title: string;
  value: (row: T) => string | number;
  filter?: boolean;
};
export function nextSort(current: string, title: string) {
  return current === title ? "-" + title : current === "-" + title ? "" : title;
}
export function tableView<T>(
  rows: T[],
  columns: Column<T>[],
  params: URLSearchParams,
) {
  const query = params.get("q")?.trim().toLowerCase() ?? "";
  const sort = params.get("sort") ?? "";
  const filter = columns.find((c) => c.filter);
  const selected = params.get("filter");
  const matches = rows.filter(
    (row) =>
      (!selected || !filter || String(filter.value(row)) === selected) &&
      columns.some((c) => String(c.value(row)).toLowerCase().includes(query)),
  );
  const column = columns.find((c) => c.title === sort.replace(/^-/, ""));
  if (column) {
    const collator = new Intl.Collator("en", { numeric: true });
    matches.sort(
      (a, b) =>
        collator.compare(String(column.value(a)), String(column.value(b))) *
        (sort.startsWith("-") ? -1 : 1),
    );
  }
  const size = [25, 50].includes(Number(params.get("size")))
    ? Number(params.get("size"))
    : 10;
  const pages = Math.max(1, Math.ceil(matches.length / size));
  const page = Math.min(
    pages,
    Math.max(1, Math.floor(Number(params.get("page")) || 1)),
  );
  return {
    items: matches.slice((page - 1) * size, page * size),
    page,
    pages,
    size,
    total: matches.length,
    sort,
    filter,
  };
}
