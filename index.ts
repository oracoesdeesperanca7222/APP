export interface Question {
  id: number;
  materia: string;
  pergunta: string;
  alternativas: {
    A: string;
    B: string;
    C: string;
    D: string;
    E: string;
  };
  correta: 'A' | 'B' | 'C' | 'D' | 'E';
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  description: string;
  color: string;
  bgColor: string;
}

export interface UserAnswer {
  questionId: number;
  selectedAnswer: 'A' | 'B' | 'C' | 'D' | 'E' | null;
}

export type Screen = 'home' | 'gerenciador' | 'respostas' | 'resultado';
