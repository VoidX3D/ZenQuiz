import { QuizCreator } from './QuizCreator.js';
import { QuizEngine } from './QuizEngine.js';
import { QuizInfo } from './QuizInfo.js';

const app = document.getElementById('app')!;
const engine = new QuizEngine(app);
let currentGameInfo: QuizInfo | null = null;

function onStartGame(data: { quiz: string; answer: string }[]): void {
  app.innerHTML = '';

  const topBar = document.createElement('div');
  topBar.className = 'game-top-bar';

  const backBtn = document.createElement('button');
  backBtn.className = 'game-back-btn';
  backBtn.innerHTML = '&larr; Back';
  backBtn.addEventListener('click', () => {
    engine.destroy();
    currentGameInfo = null;
    app.innerHTML = '';
    new QuizCreator(app).setOnStart(onStartGame);
  });
  topBar.appendChild(backBtn);
  app.appendChild(topBar);

  const gameArea = document.createElement('div');
  gameArea.className = 'game-area';
  app.appendChild(gameArea);

  const info = new QuizInfo();
  engine.setQuizInfo(info);
  info.setOnReplay(() => engine.replay());
  currentGameInfo = info;

  gameArea.appendChild(info.element);
  engine.start(data);
}

const creator = new QuizCreator(app);
creator.setOnStart(onStartGame);
