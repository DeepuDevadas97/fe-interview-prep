import { useState } from "react";
import { empty, groups, labels, validate } from "./registration";
import { useStored } from "./useStored";
const steps = ["Personal info", "Address", "Preferences", "Review"];
function Skills({
  items,
  onChange,
}: {
  items: string[];
  onChange: (items: string[]) => void;
}) {
  const [text, set] = useState("");
  function add() {
    if (text.trim()) {
      onChange([...new Set([...items, text.trim()])]);
      set("");
    }
  }
  return (
    <>
      <div className="flex gap-2">
        <input
          aria-label="Skills"
          className="flex-1"
          placeholder="Add a skill"
          value={text}
          onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
        />
        <button type="button" onClick={add}>
          Add
        </button>
      </div>
      {items.map((item) => (
        <button
          type="button"
          className="mr-2 mt-2 bg-indigo-50"
          key={item}
          onClick={() => onChange(items.filter((x) => x !== item))}
        >
          {item} ×
        </button>
      ))}
    </>
  );
}
const start = { data: empty, step: 0 };
export default function Wizard() {
  const [{ data, step }, save] = useStored("registration", start);
  const [attempted, check] = useState(false);
  const [status, setStatus] = useState("editing");
  const errors = step < 3 ? validate(data, step) : {};
  function go(step: number) {
    save({ data, step });
    check(false);
  }
  async function next() {
    if (Object.keys(errors).length) {
      check(true);
      return;
    }
    if (step < 3) return go(step + 1);
    setStatus("sending");
    await new Promise((done) => setTimeout(done, 700));
    save(start);
    setStatus("done");
  }
  if (status === "done")
    return (
      <div className="panel" role="status">
        Registration successful!{" "}
        <button onClick={() => setStatus("editing")}>Start again</button>
      </div>
    );
  return (
    <form
      className="panel mx-auto max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        void next();
      }}
    >
      <ol className="mb-7 grid grid-cols-4 gap-2 text-xs sm:text-sm">
        {steps.map((name, i) => (
          <li
            key={name}
            aria-current={step === i ? "step" : undefined}
            className={
              "border-t-4 pt-2 " +
              (i <= step
                ? "border-indigo-600 text-indigo-700"
                : "border-slate-200 text-slate-500")
            }
          >
            {name}
          </li>
        ))}
      </ol>
      <fieldset disabled={status === "sending"} className="grid gap-5">
        <legend className="mb-4 text-xl font-bold">{steps[step]}</legend>
        {step === 3
          ? groups.map((keys, i) => (
              <section key={i} className="border-b border-slate-100 pb-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold">{steps[i]}</h2>
                  <button type="button" onClick={() => go(i)}>
                    Edit {steps[i]}
                  </button>
                </div>
                {keys.map((k) => (
                  <p className="wrap-anywhere text-slate-600" key={k}>
                    {labels[k]}:{" "}
                    {k === "skills" ? data.skills.join(", ") : data[k]}
                  </p>
                ))}
              </section>
            ))
          : groups[step].map((key) => (
              <div key={key}>
                {key === "skills" ? (
                  <Skills
                    items={data.skills}
                    onChange={(skills) =>
                      save({ step, data: { ...data, skills } })
                    }
                  />
                ) : (
                  <label>
                    {labels[key]}
                    {key === "plan" ? (
                      <select
                        value={data.plan}
                        onChange={(e) =>
                          save({
                            step,
                            data: { ...data, plan: e.target.value },
                          })
                        }
                      >
                        <option value="">Choose a plan</option>
                        <option>Free</option>
                        <option>Pro</option>
                      </select>
                    ) : (
                      <input
                        value={data[key]}
                        onChange={(e) =>
                          save({
                            step,
                            data: { ...data, [key]: e.target.value },
                          })
                        }
                      />
                    )}
                  </label>
                )}
                {attempted && errors[key] && <p role="alert">{errors[key]}</p>}
              </div>
            ))}
        <div className="flex justify-end gap-3">
          {step > 0 && (
            <button type="button" onClick={() => go(step - 1)}>
              Back
            </button>
          )}
          <button className="primary">
            {step < 3
              ? "Continue"
              : status === "sending"
                ? "Submitting..."
                : "Submit"}
          </button>
        </div>
      </fieldset>
    </form>
  );
}
