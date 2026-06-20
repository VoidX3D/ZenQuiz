# ZenQuiz

A modern matching-pairs quiz game where you create your own questions and test your knowledge.

Built with vanilla TypeScript, esbuild, and zero runtime dependencies.

## Features

- **Custom Quiz Creator** — Add your own question-answer pairs before playing
- **Matching Game** — Match each question with its correct answer in a shuffled grid
- **Sound Effects** — Audio feedback for clicks, matches, errors, and victory
- **SVG Icons** — Clean, scalable icons throughout the UI
- **Responsive** — Works on mobile and desktop

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:4000 in your browser.

## Commands

| Command | Description |
|---|---|
| `npm run dev` | Start dev server on port 4000 |
| `npm run build` | Build to `dist/` via esbuild |
| `npm run typecheck` | Run TypeScript type checking |

## Project Structure

```
zenquiz/
├── index.html            Entry HTML
├── src/
│   ├── main.ts           App entry, routes between creator and game
│   ├── QuizCreator.ts    Custom quiz creation engine
│   ├── QuizEngine.ts     Game controller (match logic, scoring, sounds)
│   ├── QuizItem.ts       Individual tile component
│   ├── QuizInfo.ts       HUD (score, level, win banner, replay)
│   ├── QuizData.ts       Data model and JSON serialization
│   ├── icons.ts          SVG icon constants
│   └── style.css         Full UI styles (dark theme, glassmorphism)
├── scripts/
│   ├── dev.mjs           Dev server with esbuild watch
│   ├── build.mjs         Production build
│   └── common.mjs        Shared build config
├── bin/res/music/        Sound effects (click, success, error, win)
└── dist/                 Compiled output (gitignored)
```

## How to Play

1. Add question-answer pairs in the creator (minimum 2).
2. Click **Play Matching Game**.
3. Tap tiles to flip them — match a question with its correct answer.
4. Each correct match scores 100 points. Clear all pairs to win.

## License

MIT
