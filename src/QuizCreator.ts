import { icon } from './icons.js';
import { QuizEngine } from './QuizEngine.js';

interface QuestionPair {
  id: number;
  quiz: string;
  answer: string;
}

export class QuizCreator {
  private container: HTMLElement;
  private pairs: QuestionPair[] = [];
  private nextId = 1;
  private listEl!: HTMLElement;
  private quizInput!: HTMLInputElement;
  private answerInput!: HTMLInputElement;
  private emptyStateEl!: HTMLElement;
  private onStart: ((data: { quiz: string; answer: string }[]) => void) | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
    this.render();
  }

  setOnStart(cb: (data: { quiz: string; answer: string }[]) => void): void {
    this.onStart = cb;
  }

  private render(): void {
    this.container.innerHTML = '';

    const wrapper = document.createElement('div');
    wrapper.className = 'creator-wrapper';

    // Header
    const header = document.createElement('div');
    header.className = 'creator-header';
    header.innerHTML = `
      <div class="creator-logo">${icon('logo', 48)}</div>
      <h1 class="creator-title">ZenQuiz</h1>
      <p class="creator-subtitle">Create your own matching pairs quiz</p>
    `;
    wrapper.appendChild(header);

    // Info banner
    const info = document.createElement('div');
    info.className = 'creator-info';
    info.innerHTML = `
      <span class="info-icon">${icon('lightbulb', 18)}</span>
      <span>Add question-answer pairs below, then click Play to start the matching game.</span>
    `;
    wrapper.appendChild(info);

    // Form
    const form = document.createElement('div');
    form.className = 'creator-form';

    const inputGroup = document.createElement('div');
    inputGroup.className = 'creator-input-group';

    this.quizInput = document.createElement('input');
    this.quizInput.type = 'text';
    this.quizInput.className = 'creator-input';
    this.quizInput.placeholder = 'Question (e.g. 3 + 4)';
    this.quizInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.answerInput.focus();
    });

    this.answerInput = document.createElement('input');
    this.answerInput.type = 'text';
    this.answerInput.className = 'creator-input';
    this.answerInput.placeholder = 'Answer (e.g. 7)';
    this.answerInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.addPair();
    });

    const addBtn = document.createElement('button');
    addBtn.className = 'creator-add-btn';
    addBtn.innerHTML = `${icon('add', 20)} Add`;
    addBtn.addEventListener('click', () => this.addPair());

    inputGroup.appendChild(this.quizInput);
    inputGroup.appendChild(this.answerInput);
    inputGroup.appendChild(addBtn);
    form.appendChild(inputGroup);
    wrapper.appendChild(form);

    // Pairs list
    const listContainer = document.createElement('div');
    listContainer.className = 'creator-list-container';

    const listHeader = document.createElement('div');
    listHeader.className = 'creator-list-header';
    listHeader.innerHTML = `
      <span>Your Pairs (<span class="pair-count">0</span>)</span>
    `;
    listContainer.appendChild(listHeader);

    this.emptyStateEl = document.createElement('div');
    this.emptyStateEl.className = 'creator-empty';
    this.emptyStateEl.innerHTML = `
      ${icon('pencil', 40)}
      <p>No pairs yet. Add at least 2 to start the game.</p>
    `;
    listContainer.appendChild(this.emptyStateEl);

    this.listEl = document.createElement('div');
    this.listEl.className = 'creator-list';
    listContainer.appendChild(this.listEl);

    wrapper.appendChild(listContainer);

    // Play button
    const playBtn = document.createElement('button');
    playBtn.className = 'creator-play-btn';
    playBtn.innerHTML = `${icon('play', 22)} Play Matching Game`;
    playBtn.addEventListener('click', () => this.startGame());
    wrapper.appendChild(playBtn);

    this.container.appendChild(wrapper);
  }

  private addPair(): void {
    const quiz = this.quizInput.value.trim();
    const answer = this.answerInput.value.trim();
    if (!quiz || !answer) return;

    this.pairs.push({ id: this.nextId++, quiz, answer });
    this.quizInput.value = '';
    this.answerInput.value = '';
    this.quizInput.focus();
    this.updateList();
  }

  private removePair(id: number): void {
    this.pairs = this.pairs.filter((p) => p.id !== id);
    this.updateList();
  }

  private updateList(): void {
    const count = this.pairs.length;
    const countEl = this.container.querySelector('.pair-count');
    if (countEl) countEl.textContent = String(count);

    this.emptyStateEl.style.display = count === 0 ? 'flex' : 'none';

    this.listEl.innerHTML = '';
    for (const pair of this.pairs) {
      const row = document.createElement('div');
      row.className = 'creator-pair-row';
      row.innerHTML = `
        <div class="pair-info">
          <span class="pair-quiz">${this.escapeHtml(pair.quiz)}</span>
          <span class="pair-arrow">${icon('check', 14)}</span>
          <span class="pair-answer">${this.escapeHtml(pair.answer)}</span>
        </div>
        <button class="pair-delete-btn" data-id="${pair.id}">${icon('trash', 18)}</button>
      `;
      row.querySelector('.pair-delete-btn')!.addEventListener('click', () => this.removePair(pair.id));
      this.listEl.appendChild(row);
    }
  }

  private startGame(): void {
    if (this.pairs.length < 2) {
      this.quizInput.focus();
      this.quizInput.placeholder = 'Add at least 2 pairs!';
      this.quizInput.classList.add('shake');
      setTimeout(() => this.quizInput.classList.remove('shake'), 500);
      return;
    }
    const data = this.pairs.map((p) => ({ quiz: p.quiz, answer: p.answer }));
    if (this.onStart) this.onStart(data);
  }

  private escapeHtml(text: string): string {
    const d = document.createElement('div');
    d.textContent = text;
    return d.innerHTML;
  }
}
