import { icon } from './icons.js';

export class QuizInfo {
  public element: HTMLElement;
  private levelLabel: HTMLElement;
  private scoreLabel: HTMLElement;
  public infoLabel: HTMLElement;
  public replayBtn: HTMLElement;
  private winBanner: HTMLElement;
  private onReplayCb: (() => void) | null = null;

  constructor() {
    this.element = document.createElement('div');
    this.element.className = 'quiz-hud';

    const topRow = document.createElement('div');
    topRow.className = 'hud-top';

    this.levelLabel = document.createElement('span');
    this.levelLabel.className = 'hud-level';

    this.scoreLabel = document.createElement('span');
    this.scoreLabel.className = 'hud-score';

    topRow.appendChild(this.levelLabel);
    topRow.appendChild(this.scoreLabel);

    this.infoLabel = document.createElement('div');
    this.infoLabel.className = 'hud-info';

    this.winBanner = document.createElement('div');
    this.winBanner.className = 'hud-win-banner';
    this.winBanner.style.display = 'none';
    this.winBanner.innerHTML = `
      <span class="win-icon">${icon('trophy', 36)}</span>
      <span class="win-text">Victory!</span>
    `;

    this.replayBtn = document.createElement('button');
    this.replayBtn.className = 'replay-btn';
    this.replayBtn.innerHTML = `${icon('replay', 20)} Play Again`;
    this.replayBtn.addEventListener('click', () => {
      if (this.onReplayCb) this.onReplayCb();
      this.hideWin();
    });
    this.replayBtn.style.display = 'none';

    this.element.appendChild(topRow);
    this.element.appendChild(this.infoLabel);
    this.element.appendChild(this.winBanner);
    this.element.appendChild(this.replayBtn);
  }

  setOnReplay(cb: () => void): void {
    this.onReplayCb = cb;
  }

  reset(): void {
    this.infoLabel.textContent = '';
    this.level(1);
    this.score(0);
    this.hideWin();
  }

  level(value: number): void {
    this.levelLabel.textContent = `Level ${value}`;
  }

  score(value: number): void {
    this.scoreLabel.textContent = `Score: ${value}`;
  }

  showWin(): void {
    this.winBanner.style.display = 'flex';
    this.replayBtn.style.display = 'inline-flex';
    this.infoLabel.textContent = 'All pairs matched!';
  }

  private hideWin(): void {
    this.winBanner.style.display = 'none';
    this.replayBtn.style.display = 'none';
  }
}
