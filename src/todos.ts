export type Task = { id: string; title: string; done: boolean };
export const filters = ["All", "Active", "Completed"] as const;
export type Filter = (typeof filters)[number];
export function visible(tasks: Task[], filter: Filter) {
  return tasks.filter(
    (task) => filter === "All" || task.done === (filter === "Completed"),
  );
}
