import { useState, useEffect } from 'react';
import { timeToString } from './utils';

export default function Tabs({ working, setWorking, setTimer, setDefaultTime, isStarted }) {
  // const [duration, setDuration] = useState(working ? 25 : 5)
  let duration = working ? 25 : 5
  console.log(duration)

  useEffect(() => {
    setTimer(timeToString(duration * 60 * 1000))
    setDefaultTime(duration * 60 * 1000)
  }, [duration, setDefaultTime, setTimer])
  
  const handleClick = () => {
    setWorking(prev => !prev);
    console.log(working)
  };
  
  return (
    <div className="flex flex-row my-5 bg-amber-100 rounded-md w-full p-5">
      <button
        className="text-center border border-black cursor:pointer rounded-md w-2/3 mr-5 py-1 hover:bg-amber-100  bg-amber-200 disabled:bg-amber-100"
        disabled={working || isStarted}
        onClick={handleClick}
        title="Click to start working."
      >
        Work
      </button>
      <button
        className="text-center border border-black cursor:pointer rounded-md w-2/3 py-1 hover:bg-amber-100  bg-amber-200 disabled:bg-amber-100"
        disabled={!working || isStarted}
        onClick={handleClick}
        title="Click to go on a break."
      >
        Break
      </button>
    </div>
  );
}
