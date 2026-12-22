import { useState, useEffect } from "react";
import { v4 as uuid } from "uuid";
import Task from "./Task";

export default function TaskManager() {
  const [taskInput, setTaskInput] = useState("");
  // const [queue, setQueue] = useState(1)
  const [taskList, setTaskList] = useState(JSON.parse(localStorage.getItem("tasks")) || [
    { queue: 1,  id: uuid(), task: "Example: Task 1", done: false },
  ]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(taskList))
  }, [taskList])

  const handleChange = (evt) => {
    setTaskInput(evt.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setTaskList((prev) => {
      return [...prev, { queue: prev.length + 1, id: uuid(), task: taskInput, done: false }];
    });
    setTaskInput("")
  };

  const handleDone = (id) => {
    setTaskList(prev => {
      return prev.map(t => {
        if (t.id === id) {
          return { ...t, done: !t.done }
        } else {
          return t
        }
      })
    })
  }

  const handleDelete = (id) => { setTaskList((prev) => { return prev.filter(t => t.id !== id) }) }

  return (
    <div className="flex flex-col justify-center items-center bg-amber-100 min-h-2/3 min-w-80 p-5 rounded-md">
      <h2 className="text-3xl">Task Manager</h2>

      <form className="flex flex-row my-5 w-full" onSubmit={handleSubmit}>
        <input
          className="border border-black rounded-md mr-auto text-center w-2/3 focus:outline-0 focus:bg-amber-200 hover:bg-amber-200"
          type="text"
          placeholder="write your task here"
          value={taskInput}
          onChange={handleChange}
          required
        />
        <button
          className="border border-black rounded-md w-20 px-2 py-1 cursor-pointer bg-amber-200  hover:bg-amber-100"
          type="submit"
        >
          Add
        </button>
      </form>

      {taskList.map((t) => {
        return <Task key={t.id} t={t} handleDone={handleDone} handleDelete={handleDelete} />;
      })}
    </div>
  );
}
