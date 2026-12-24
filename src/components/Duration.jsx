import { useState, useEffect } from "react";
import { timeToString } from "./utils";

export default function Duration({
  working,
  setTimer,
  setDefaultTime,
  isStarted,
}) {
  const [duration, setDuration] = useState(working ? 25 : 5);

  // useEffect(() => {
  //   setDefaultTime((working ? 25 : 5) * 60 * 1000);
  // }, [working]);

  const handleChange = (evt) => {
    setDuration(parseInt(evt.target.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setDefaultTime(duration * 60 * 1000);
    setTimer(timeToString(duration * 60 * 1000));
  };

  return (
    <form
      className="flex flex-row justify-center items-center bg-amber-100 min-h-2/3 min-w-80 p-5 mb-5 rounded-md"
      onSubmit={handleSubmit}
    >
      <input
        className="no-spinner border border-black rounded-md mr-auto text-center w-2/3 py-1 focus:outline-0 focus:bg-amber-200 hover:bg-amber-200"
        min="5"
        max={working ? 50 : 10}
        type="number"
        placeholder="set duration here"
        value={duration}
        onChange={handleChange}
        required
        disabled={isStarted}
      />
      <button
        className="border border-black rounded-md w-20 px-2 py-1 cursor-pointer bg-amber-200  hover:bg-amber-100"
        type="submit"
      >
        Set
      </button>
    </form>
  );
}
