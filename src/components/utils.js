const timeToString = (time) => {
  const min = Math.floor(time / 60_000);
  const sec = Math.floor((time % 60_000) / 1000);
  return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}`
}

export {
  timeToString,
}