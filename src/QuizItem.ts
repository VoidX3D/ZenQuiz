export class QuizItem {
  public element: HTMLDivElement;
  public quizIndex: number;
  public quiz: string;
  public matched: boolean = false;
  private selected: boolean = false;
  private textEl: HTMLSpanElement;

  constructor(quiz: string, quizIndex: number) {
    this.quiz = quiz;
    this.quizIndex = quizIndex;
    this.element = document.createElement('div');
    this.element.className = 'quiz-tile';
    this.textEl = document.createElement('span');
    this.textEl.className = 'quiz-tile-text';
    this.textEl.textContent = this.quiz;
    this.element.appendChild(this.textEl);
  }

  render(): void {
    this.element.className = 'quiz-tile';
    this.textEl.textContent = this.quiz;
    this.matched = false;
    this.selected = false;
  }

  setSelected(selected: boolean): void {
    this.selected = selected;
    this.element.classList.toggle('selected', selected);
  }

  setMatched(): void {
    this.matched = true;
    this.element.classList.add('matched');
    setTimeout(() => {
      this.element.classList.add('hidden');
    }, 400);
  }

  reset(): void {
    this.matched = false;
    this.selected = false;
    this.element.className = 'quiz-tile';
  }
}
