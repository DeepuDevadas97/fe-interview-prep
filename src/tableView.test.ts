import { expect, it } from "vitest";
import { tableView, nextSort } from "./tableView";
it("restores sorted pages and leaves the source unchanged", () => {
  const rows = Array.from({ length: 64 }, (_, i) => i);
  const params = new URLSearchParams("sort=-ID&size=25&page=2&filter=1");
  const view = tableView(
    rows,
    [
      { title: "ID", value: (n) => n },
      { title: "Odd", value: (n) => n % 2, filter: true },
    ],
    params,
  );
  expect(view.items).toEqual([13, 11, 9, 7, 5, 3, 1]);
  expect(rows[0]).toBe(0);
  expect(nextSort("-ID", "ID")).toBe("");
});
