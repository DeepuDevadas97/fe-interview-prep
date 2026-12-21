import { it, expect, vi, afterEach } from "vitest";
import { scheduleSearch, highlight } from "./productSearch";
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
it("debounces typing and discards a late response even if fetch ignores abort", async () => {
  vi.useFakeTimers();
  let resolve!: (response: Response) => void;
  const promise = new Promise<Response>((done) => {
    resolve = done;
  });
  const request = vi
    .fn()
    .mockReturnValueOnce(promise)
    .mockResolvedValue(Response.json({ products: ["new"] }));
  vi.stubGlobal("fetch", request);
  const show = vi.fn();
  scheduleSearch("r", show, show)();
  const stop = scheduleSearch("react", show, show);
  await vi.advanceTimersByTimeAsync(350);
  expect(request).toHaveBeenCalledTimes(1);
  stop();
  scheduleSearch("new", show, show);
  await vi.advanceTimersByTimeAsync(350);
  resolve(Response.json({ products: ["old"] }));
  await vi.advanceTimersByTimeAsync(1);
  expect(show.mock.calls).toEqual([[["new"]]]);
});
it("matches punctuation literally", () =>
  expect(highlight("a.b", ".")).toEqual(["a", ".", "b"]));
