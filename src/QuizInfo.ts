import { QuizEngine } from './QuizEngine.js';

export class QuizInfo {
  public element: HTMLElement;
  public levelLabel: HTMLElement;
  public scoreLabel: HTMLElement;
  public infoLabel: HTMLElement;
  public replayBtn: HTMLElement;
  private engine: QuizEngine;

  constructor(engine: QuizEngine) {
    this.engine = engine;
    this.element = document.createElement('div');
    this.element.className = 'quiz-hud';

    this.levelLabel = document.createElement('span');
    this.levelLabel.className = 'hud-level';

    this.scoreLabel = document.createElement('span');
    this.scoreLabel.className = 'hud-score';

    this.infoLabel = document.createElement('span');
    this.infoLabel.className = 'hud-info';

    this.replayBtn = document.createElement('button');
    this.replayBtn.className = 'replay-btn';
    this.replayBtn.textContent = '↺ Replay';
    this.replayBtn.addEventListener('click', () => {
      this.engine.replay();
      this.replayBtn.style.display = 'none';
    });
    this.replayBtn.style.display = 'none';

    const topRow = document.createElement('div');
    topRow.className = 'hud-top';
    topRow.appendChild(this.levelLabel);
    topRow.appendChild(this.scoreLabel);

    this.element.appendChild(topRow);
    this.element.appendChild(this.infoLabel);
    this.element.appendChild(this.replayBtn);
  }

  reset(): void {
    this.infoLabel.textContent = '';
    this.level(1);
    this.score(0);
    this.replayBtn.style.display = 'none';
  }

  level(value: number): void {
    this.levelLabel.textContent = `Level ${value}`;
  }

  score(value: number): void {
    this.scoreLabel.textContent = `Score: ${value}`;
  }

  showWin(): void {
    this.infoLabel.textContent = '🎉 Awesome! You win!';
    this.replayBtn.style.display = 'block';
  }
}
