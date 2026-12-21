import { expect, it } from "vitest";
import { visible } from "./todos";
it("keeps only unfinished tasks when clearing completed", () => {
  const task = { id: "1", title: "Read", done: false };
  expect(visible([task, { ...task, id: "2", done: true }], "Active")).toEqual([
    task,
  ]);
});
