import { QuizData } from './QuizData.js';
import { QuizItem } from './QuizItem.js';
import { QuizInfo } from './QuizInfo.js';

export class QuizEngine {
  private quizData: QuizData;
  public quizInfo!: QuizInfo;
  private score: number = 0;
  private level: number = 1;
  private lastSelected: QuizItem | null = null;
  private quizItems: QuizItem[] = [];
  private hittedIndex: number = 0;
  private container: HTMLElement;
  private tilesContainer: HTMLElement;

  constructor(data: string, container: HTMLElement) {
    this.container = container;
    this.quizData = QuizData.fromJSON(data);
    this.tilesContainer = document.createElement('div');
    this.tilesContainer.className = 'tiles-grid';
    this.container.appendChild(this.tilesContainer);
    this.start();
  }

  private start(): void {
    this.createQuizItems(this.quizData.getDataTable());
    this.quizItems = QuizEngine.shuffle(this.quizItems);
    this.drawQuizItems();
    this.restart();
  }

  private createQuizItems(dataTable: any[]): void {
    for (let i = 0; i < dataTable.length; i++) {
      const quizItemQ = new QuizItem(dataTable[i].quiz, i);
      const quizItemA = new QuizItem(dataTable[i].answer, i);
      this.quizItems.push(quizItemQ);
      this.quizItems.push(quizItemA);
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
    const audio = new Audio('bin/res/music/clippity-clop.mp3');
    audio.loop = true;
    audio.volume = 0.3;
    audio.play().catch(() => {});
  }

  restart(): void {
    this.score = 0;
    this.level = 1;
    this.hittedIndex = 0;
    this.lastSelected = null;
    this.quizItems.forEach(item => item.reset());
    this.quizInfo.reset();
    this.playMusic();
  }

  replay(): void {
    this.quizItems = [];
    this.hittedIndex = 0;
    this.score = 0;
    this.level = 1;
    this.createQuizItems(this.quizData.getDataTable());
    this.quizItems = QuizEngine.shuffle(this.quizItems);
    this.drawQuizItems();
    this.quizInfo.reset();
    this.playMusic();
  }

  setQuizInfo(info: QuizInfo): void {
    this.quizInfo = info;
  }
}
