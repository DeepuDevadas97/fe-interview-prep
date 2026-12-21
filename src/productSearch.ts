export type Product = { id: number; title: string; description: string };
export function highlight(text: string, query: string) {
  return text.split(
    new RegExp("(" + query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"),
  );
}
export function scheduleSearch(
  query: string,
  success: (items: Product[]) => void,
  fail: () => void,
) {
  const controller = new AbortController();
  const timer = setTimeout(async () => {
    try {
      const response = await fetch(
        "https://dummyjson.com/products/search?q=" + encodeURIComponent(query),
        { signal: controller.signal },
      );
      if (!response.ok) throw Error();
      const data = await response.json();
      if (!controller.signal.aborted) success(data.products);
    } catch {
      if (!controller.signal.aborted) fail();
    }
  }, 350);
  return () => {
    clearTimeout(timer);
    controller.abort();
  };
}
