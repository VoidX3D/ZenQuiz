import { QuizData } from './QuizData.js';
import { QuizItem } from './QuizItem.js';
import { QuizInfo } from './QuizInfo.js';
import { icon } from './icons.js';

export class QuizEngine {
  private quizData!: QuizData;
  private quizInfo!: QuizInfo;
  private score = 0;
  private level = 1;
  private lastSelected: QuizItem | null = null;
  private quizItems: QuizItem[] = [];
  private hittedIndex = 0;
  private container: HTMLElement;
  private tilesContainer!: HTMLElement;
  private bgMusic: HTMLAudioElement | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  start(data: { quiz: string; answer: string }[]): void {
    this.clear();
    this.quizData = QuizData.fromJSON({
      userId: 'local',
      dataTable: data,
      lrsConfig: {},
      strategies: { quizType: 1, rules: [{ quiz: 'answer' }] },
      loID: 'custom-' + Date.now(),
    });

    this.container.innerHTML = '';
    this.tilesContainer = document.createElement('div');
    this.tilesContainer.className = 'tiles-grid';

    this.createQuizItems(data);
    this.quizItems = QuizEngine.shuffle(this.quizItems);
    this.drawQuizItems();
    this.restart();
  }

  private clear(): void {
    this.stopMusic();
    this.quizItems = [];
    this.hittedIndex = 0;
    this.score = 0;
    this.level = 1;
    this.lastSelected = null;
  }

  private createQuizItems(dataTable: { quiz: string; answer: string }[]): void {
    for (let i = 0; i < dataTable.length; i++) {
      this.quizItems.push(new QuizItem(dataTable[i].quiz, i));
      this.quizItems.push(new QuizItem(dataTable[i].answer, i));
    }
  }

  static shuffle<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  private drawQuizItems(): void {
    this.tilesContainer.innerHTML = '';
    for (const item of this.quizItems) {
      item.render();
      this.tilesContainer.appendChild(item.element);
      item.element.addEventListener('click', () => this.onItemClick(item));
    }
    if (this.quizInfo) {
      this.container.insertBefore(this.quizInfo.element, this.tilesContainer);
    }
    this.container.appendChild(this.tilesContainer);
  }

  private onItemClick(item: QuizItem): void {
    if (item.matched) return;
    if (this.lastSelected === item) return;

    if (this.lastSelected !== null) {
      if (item.quizIndex === this.lastSelected.quizIndex) {
        this.playSound('success');
        this.lastSelected.setMatched();
        item.setMatched();
        this.hittedIndex += 2;
        this.lastSelected = null;
        this.score += 100;
        this.quizInfo.score(this.score);
        if (this.isFinish()) {
          this.playSound('win');
          this.quizInfo.showWin();
        }
      } else {
        this.playSound('error');
        this.lastSelected.setSelected(false);
        item.setSelected(false);
        this.lastSelected = null;
      }
    } else {
      this.playSound('click');
      item.setSelected(true);
      this.lastSelected = item;
    }
  }

  private isFinish(): boolean {
    return this.hittedIndex === this.quizItems.length;
  }

  private playSound(name: string): void {
    const audio = new Audio(`bin/res/music/${name}.wav`);
    audio.volume = name === 'click' || name === 'success' ? 0.6 : 0.8;
    audio.play().catch(() => {});
  }

  private playMusic(): void {
    this.stopMusic();
    this.bgMusic = new Audio('bin/res/music/clippity-clop.mp3');
    this.bgMusic.loop = true;
    this.bgMusic.volume = 0.25;
    this.bgMusic.play().catch(() => {});
  }

  private stopMusic(): void {
    if (this.bgMusic) {
      this.bgMusic.pause();
      this.bgMusic = null;
    }
  }

  restart(): void {
    this.score = 0;
    this.level = 1;
    this.hittedIndex = 0;
    this.lastSelected = null;
    this.quizItems.forEach((item) => item.reset());
    if (this.quizInfo) this.quizInfo.reset();
    this.playMusic();
  }

  replay(): void {
    const data = this.quizData.getDataTable();
    this.clear();
    this.start(data);
  }

  setQuizInfo(info: QuizInfo): void {
    this.quizInfo = info;
  }

  destroy(): void {
    this.stopMusic();
    this.quizItems = [];
    this.container.innerHTML = '';
  }
}
