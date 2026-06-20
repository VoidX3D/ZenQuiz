export class QuizData {
  private quizType: number = 0;
  private userId: string = '';
  private dataTable: { [key: string]: string }[] = [];
  private lrsConfig: { [key: string]: string } = {};
  private strategies: any = {};
  private loID: string = '';

  constructor(userId: string, dataTable: { [key: string]: string }[], lrsConfig: { [key: string]: string }, strategies: any, loID: string) {
    this.userId = userId;
    this.dataTable = dataTable;
    this.lrsConfig = lrsConfig;
    this.strategies = strategies;
    this.loID = loID;
  }

  getQuizType(): number {
    if (this.strategies != null) {
      this.quizType = this.strategies.quizType;
    }
    return this.quizType;
  }

  getUserId(): string {
    return this.userId;
  }

  getDataTable(): any {
    return this.dataTable;
  }

  getStrategies(): any {
    return this.strategies;
  }

  getLoID(): string {
    return this.loID;
  }

  toJSON(): QuizDataJSON {
    return {
      userId: this.userId,
      dataTable: this.dataTable,
      lrsConfig: this.lrsConfig,
      strategies: this.strategies,
      loID: this.loID,
    };
  }

  static fromJSON(json: QuizDataJSON | string): QuizData {
    if (typeof json === 'string') {
      return JSON.parse(json, QuizData.reviver);
    }
    const instance = Object.create(QuizData.prototype);
    return Object.assign(instance, json);
  }

  static reviver(key: string, value: any): any {
    return key === '' ? QuizData.fromJSON(value) : value;
  }
}

export interface QuizDataJSON {
  userId: string;
  dataTable: { [key: string]: string }[];
  lrsConfig: { [key: string]: string };
  strategies: any;
  loID: string;
}
