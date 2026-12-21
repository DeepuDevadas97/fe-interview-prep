import { useState } from "react";
import { useStored } from "./useStored";
import { visible, filters, type Filter, type Task } from "./todos";
function TitleForm({
  initial = "",
  save,
  cancel,
}: {
  initial?: string;
  save: (title: string) => void;
  cancel?: () => void;
}) {
  return (
    <form
      className="flex flex-1 gap-2"
      onSubmit={(e) => {
        e.preventDefault();
        const title = String(new FormData(e.currentTarget).get("title")).trim();
        if (!title) return;
        save(title);
        e.currentTarget.reset();
      }}
    >
      <input
        className="flex-1"
        name="title"
        defaultValue={initial}
        aria-label={cancel ? "Edit title" : "Task title"}
        placeholder="What needs doing?"
      />
      <button className="primary">{cancel ? "Save" : "Add task"}</button>
      {cancel && (
        <button type="button" onClick={cancel}>
          Cancel
        </button>
      )}
    </form>
  );
}
export default function Todo() {
  const [tasks, setTasks] = useStored<Task[]>("tasks", []);
  const [filter, setFilter] = useStored<Filter>("filter", "All");
  const [editing, edit] = useState("");
  const shown = visible(tasks, filter);
  function update(task: Task) {
    setTasks(tasks.map((t) => (t.id === task.id ? task : t)));
  }
  return (
    <section className="panel mx-auto max-w-2xl">
      <TitleForm
        save={(title) =>
          setTasks([...tasks, { id: crypto.randomUUID(), title, done: false }])
        }
      />
      <div className="my-5 flex gap-1">
        {filters.map((f) => (
          <button
            key={f}
            aria-pressed={f === filter}
            className="text-slate-500 aria-pressed:bg-indigo-50 aria-pressed:text-indigo-700"
            onClick={() => {
              setFilter(f);
              edit("");
            }}
          >
            {f}
          </button>
        ))}
      </div>
      <ul className="divide-y divide-slate-100">
        {shown.map((task) => (
          <li key={task.id} className="flex items-center py-3">
            {editing === task.id ? (
              <TitleForm
                initial={task.title}
                cancel={() => edit("")}
                save={(title) => {
                  update({ ...task, title });
                  edit("");
                }}
              />
            ) : (
              <>
                <label className="flex min-w-0 flex-1 items-center gap-3 text-base">
                  <input
                    type="checkbox"
                    className="size-5 shrink-0 accent-indigo-600"
                    checked={task.done}
                    onChange={() => update({ ...task, done: !task.done })}
                  />
                  <span
                    className={
                      task.done
                        ? "wrap-anywhere text-slate-400 line-through"
                        : "wrap-anywhere"
                    }
                  >
                    {task.title}
                  </span>
                </label>
                <button onClick={() => edit(task.id)}>Edit</button>
                <button
                  className="text-red-600"
                  onClick={() =>
                    setTasks(tasks.filter((t) => t.id !== task.id))
                  }
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      {!shown.length && (
        <p className="py-10 text-center text-slate-500">No tasks here yet</p>
      )}
      <footer className="mt-3 flex items-center justify-between border-t border-slate-200 pt-4 text-sm text-slate-500">
        {visible(tasks, "Active").length} left
        <button
          disabled={!tasks.some((t) => t.done)}
          onClick={() => setTasks(visible(tasks, "Active"))}
        >
          Clear completed
        </button>
      </footer>
    </section>
  );
}
