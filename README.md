# Pomodoro Timer

A simple Pomodoro productivity timer built with React, Vite, and Tailwind CSS. Alternate between work sessions and breaks while managing your tasks.

## Features

- **Pomodoro timer** — Start, pause, resume, and stop work or break sessions
- **Custom durations** — Set your own work and break lengths (in minutes)
- **Task manager** — Add, complete, and delete tasks (saved to localStorage)
- **Work / Break tabs** — Switch between focus and break modes

## Tech Stack

- React 19
- Vite
- Tailwind CSS 4
- uuid

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## Project Structure

```
src/
├── App.jsx
├── main.jsx
├── index.css
├── App.css
├── components/
│   ├── Timer.jsx        # Countdown timer with start/pause/stop
│   ├── Tabs.jsx         # Work / Break mode switcher
│   ├── Duration.jsx     # Custom duration input form. Currently diasabled.
│   ├── TaskManager.jsx  # Task list with localStorage
│   ├── Task.jsx         # Individual task item
│   └── utils.js         # timeToString helper
```

## Usage

1. Click **Work** or **Break** to select a session type.
2. Optionally adjust the duration with the **Set** button.
3. Click **Start** to begin the countdown.
4. Use **Pause** / **Resume** to temporarily stop the timer.
5. Click **Stop** to reset the session.
6. Add tasks in the Task Manager to track what you're working on.

## License

MIT
