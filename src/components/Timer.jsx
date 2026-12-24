import { useState, useRef } from "react";
import { timeToString } from "./utils";
import Duration from "./Duration";
import Tabs from "./Tabs";

// const defaultTime = 1500000; //in ms

export default function Timer() {
  const [defaultTime, setDefaultTime] = useState(1500000) //in ms
  const [timer, setTimer] = useState(timeToString(defaultTime));
  const [isPaused, setIsPaused] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [working, setWorking] = useState(true); // set working stauts or on a break
  
  const intervalRef = useRef(null);
  const startTime = useRef(null);
  const elapsedRef = useRef(null);

  const handleStart = () => {
    setIsStarted(true);
    setIsPaused(false);
    clearInterval(intervalRef.current);
    const start = Date.now();
    startTime.current = start;
    console.log("start: ", timeToString(start));

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - start;

      const remaining = defaultTime - elapsed;
      if (remaining <= 0) {
        clearInterval(intervalRef.current);
        console.log("completed");
        setTimer(timeToString(defaultTime));
        setIsStarted(false);
        setIsPaused(true);
      } else {
        // console.log(
        //   "elapsed: ",
        //   timeToString(elapsed),
        //   " remaining: ",
        //   timeToString(remaining),
        // );
        setTimer(timeToString(remaining));
      }
    }, 100);
  };

  const handlePauseResume = () => {
    if (!isPaused) {
      setIsPaused(true);
      // setPausedBefore(true)
      console.log("paused: ", isPaused);
      // setPausedAt(Date.now())
      elapsedRef.current = Date.now() - startTime.current;
      clearInterval(intervalRef.current);
    } else {
      setIsPaused(false);
      clearInterval(intervalRef.current);

      const start = Date.now();
      startTime.current = start;
      console.log("resume: ", timeToString(start));

      intervalRef.current = setInterval(() => {
        const elapsed = Date.now() - start;

        const remaining = defaultTime - (elapsedRef.current + elapsed);
        if (remaining <= 0) {
          clearInterval(intervalRef.current);
          console.log("completed");
          setTimer(timeToString(defaultTime));
          setIsStarted(false);
          setIsPaused(true);
        } else {
          // console.log(
          //   "elapsed: ",
          //   timeToString(elapsed),
          //   " remaining: ",
          //   timeToString(remaining),
          //   " running from resume",
          // );
          setTimer(timeToString(remaining));
        }
      }, 100);
    }
  };

  const handleStop = () => {
    clearInterval(intervalRef.current);
    console.log("stopped");
    setTimer(timeToString(defaultTime));
    setIsStarted(false);
    setIsPaused(false);
    startTime.current = null;
    elapsedRef.current = null;
    // setPausedBefore(false)
  };

  return (
    <div className="flex flex-col">
      
      <Tabs working={working} setWorking={setWorking} setTimer={setTimer} setDefaultTime={setDefaultTime} isStarted={isStarted} />
      {/* <Duration working={working} setWorking={setWorking} setTimer={setTimer} setDefaultTime={setDefaultTime} isStarted={isStarted} />*/}

      <main className="flex flex-col justify-center items-center bg-amber-100 min-h-2/3 min-w-80 p-5 mb-5 rounded-md">
        <h1 className="text-5xl mb-5">{timer}</h1>
        <div className="flex flex-row w-full justify-between">
          <button
            className="border border-black cursor:pointer rounded-md w-20 py-1 hover:bg-amber-100  bg-amber-200 disabled:bg-amber-100 disabled:text-gray-500"
            onClick={handleStart}
            disabled={isStarted}
          >
            Start
          </button>
          <button
            className="border border-black cursor:pointer rounded-md w-20 py-1 hover:bg-amber-100 disabled:bg-amber-100 disabled:text-gray-500  bg-amber-200"
            onClick={handlePauseResume}
            disabled={!isStarted}
          >
            {isPaused ? "Resume" : "Pause"}
          </button>
          <button
            className="border border-black cursor:pointer rounded-md w-20 py-1 hover:bg-amber-100  bg-amber-200 disabled:bg-amber-100 disabled:text-gray-500"
            onClick={handleStop}
            disabled={!isStarted}
          >
            Stop
          </button>
        </div>
      </main>
    </div>
  );
}

// start Time = Date.now()
// pause Time = Date.now()
// elapsed after start = Date.now() - start
// remaining = Date.now() - start time
// stop -> null
// default -> 25:00
// break -> 5:00
//
// handlePause
//
// isPaused -> true
// clearInterval
// record remaining
//
// resume = isPaused -> false
// record start > calculate elapsed > start interval > set timer
