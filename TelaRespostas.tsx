import { CheckCircle2 } from 'lucide-react';
import { Question, UserAnswer, Screen } from '../types';
import { subjects } from '../data/subjects';

interface TelaRespostasProps {
  questions: Question[];
  userAnswers: UserAnswer[];
  onAnswer: (questionId: number, answer: 'A' | 'B' | 'C' | 'D' | 'E') => void;
  onNavigate: (screen: Screen) => void;
}

export function TelaRespostas({ questions, userAnswers, onAnswer, onNavigate }: TelaRespostasProps) {
  const getSubjectName = (materiaId: string): string => {
    const subject = subjects.find(s => s.id === materiaId);
    return subject?.name || materiaId;
  };

  const getSubjectColor = (materiaId: string): string => {
    const subject = subjects.find(s => s.id === materiaId);
    return subject?.color || 'text-slate-600';
  };

  const getSubjectBgColor = (materiaId: string): string => {
    const subject = subjects.find(s => s.id === materiaId);
    return subject?.bgColor || 'bg-slate-50';
  };

  const getAnswer = (questionId: number): 'A' | 'B' | 'C' | 'D' | 'E' | null => {
    const answer = userAnswers.find(a => a.questionId === questionId);
    return answer?.selectedAnswer || null;
  };

  const answeredCount = userAnswers.filter(a => a.selectedAnswer !== null).length;
  const allAnswered = answeredCount === questions.length;

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <div className="sticky top-0 bg-white border-b border-slate-200 px-8 py-4 z-10 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-800">Responda as questões</h1>
            <p className="text-sm text-slate-500">{answeredCount} de {questions.length} respondidas</p>
          </div>
          <button
            onClick={() => onNavigate('resultado')}
            disabled={!allAnswered}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              allAnswered
                ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <CheckCircle2 size={20} />
            Ver Resultado
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8 space-y-6 pb-24">
        {questions.map((question, index) => {
          const selectedAnswer = getAnswer(question.id);

          return (
            <div
              key={question.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-100"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-sm font-medium text-slate-400">
                  QUESTÃO {index + 1} DE {questions.length}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSubjectBgColor(question.materia)} ${getSubjectColor(question.materia)}`}>
                  {getSubjectName(question.materia)}
                </span>
              </div>

              <p className="text-slate-800 text-lg mb-6 leading-relaxed">{question.pergunta}</p>

              <div className="space-y-3">
                {(['A', 'B', 'C', 'D', 'E'] as const).map(letter => (
                  <button
                    key={letter}
                    onClick={() => onAnswer(question.id, letter)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                      selectedAnswer === letter
                        ? 'bg-orange-50 border-orange-400 text-orange-900'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <span className={`font-bold mr-3 ${selectedAnswer === letter ? 'text-orange-500' : 'text-slate-400'}`}>
                      {letter})
                    </span>
                    {question.alternativas[letter]}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-0 left-72 right-0 bg-white border-t border-slate-200 px-8 py-4 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-500">
              {!allAnswered
                ? `Faltam ${questions.length - answeredCount} questões para responder`
                : 'Todas as questões foram respondidas'}
            </p>
          </div>
          <button
            onClick={() => onNavigate('resultado')}
            disabled={!allAnswered}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              allAnswered
                ? 'bg-green-500 hover:bg-green-600 text-white shadow-lg'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
          >
            <CheckCircle2 size={20} />
            Ver Resultado
          </button>
        </div>
      </div>
    </div>
  );
}
