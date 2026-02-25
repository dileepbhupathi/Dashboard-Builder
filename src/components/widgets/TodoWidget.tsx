import { useState } from "react";

export default function TodoWidget() {
  const [tasks, setTasks] =
    useState<string[]>([]);
  const [input, setInput] =
    useState("");

  const addTask = () => {
    if (!input) return;
    setTasks([...tasks, input]);
    setInput("");
  };

  return (
    <>
      <div className="todo-input">
        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
        />

        <button onClick={addTask}>
          Add
        </button>
      </div>

      {tasks.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
    </>
  );
}