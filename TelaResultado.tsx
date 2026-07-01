import { CheckCircle2, XCircle, RotateCcw, Trophy, Target, X } from 'lucide-react';
import { Question, UserAnswer, Screen } from '../types';
import { subjects } from '../data/subjects';

interface TelaResultadoProps {
  questions: Question[];
  userAnswers: UserAnswer[];
  onNavigate: (screen: Screen) => void;
  onReset: () => void;
}

export function TelaResultado({ questions, userAnswers, onNavigate, onReset }: TelaResultadoProps) {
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

  const results = questions.map(question => {
    const userAnswer = getAnswer(question.id);
    const isCorrect = userAnswer === question.correta;
    return { question, userAnswer, isCorrect };
  });

  const correctCount = results.filter(r => r.isCorrect).length;
  const incorrectCount = results.filter(r => !r.isCorrect).length;
  const percentage = Math.round((correctCount / questions.length) * 100);

  const handleNewTraining = () => {
    onReset();
    onNavigate('gerenciador');
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa]">
      <div className="bg-white border-b border-slate-200 px-8 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-slate-800 mb-6">Resultado do Treino</h1>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-slate-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-slate-800">{questions.length}</p>
              <p className="text-sm text-slate-500">Total</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-green-600">{correctCount}</p>
              <p className="text-sm text-green-600">Acertos</p>
            </div>
            <div className="bg-red-50 rounded-xl p-4 text-center">
              <p className="text-3xl font-bold text-red-600">{incorrectCount}</p>
              <p className="text-sm text-red-600">Erros</p>
            </div>
            <div className={`rounded-xl p-4 text-center ${percentage >= 70 ? 'bg-green-50' : percentage >= 50 ? 'bg-amber-50' : 'bg-red-50'}`}>
              <p className={`text-3xl font-bold ${percentage >= 70 ? 'text-green-600' : percentage >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                {percentage}%
              </p>
              <p className={`text-sm ${percentage >= 70 ? 'text-green-600' : percentage >= 50 ? 'text-amber-600' : 'text-red-600'}`}>
                Aproveitamento
              </p>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {percentage >= 70 ? (
              <>
                <Trophy className="text-green-500" size={24} />
                <span className="text-green-600 font-semibold">Parabéns! Ótimo desempenho!</span>
              </>
            ) : percentage >= 50 ? (
              <>
                <Target className="text-amber-500" size={24} />
                <span className="text-amber-600 font-semibold">Bom trabalho! Continue praticando.</span>
              </>
            ) : (
              <>
                <X className="text-red-500" size={24} />
                <span className="text-red-600 font-semibold">Continue estudando para melhorar!</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-8 space-y-6 pb-32">
        {results.map((result, index) => {
          const { question, userAnswer, isCorrect } = result;

          return (
            <div
              key={question.id}
              className={`rounded-xl p-6 border-2 ${
                isCorrect
                  ? 'bg-green-50 border-green-300'
                  : 'bg-red-50 border-red-300'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="text-green-500" size={22} />
                  ) : (
                    <XCircle className="text-red-500" size={22} />
                  )}
                  <span className={`font-semibold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                    QUESTÃO {index + 1} — {isCorrect ? 'ACERTOU!' : 'ERROU'}
                  </span>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSubjectBgColor(question.materia)} ${getSubjectColor(question.materia)}`}>
                  {getSubjectName(question.materia)}
                </span>
              </div>

              <p className="text-slate-800 text-lg mb-6 leading-relaxed">{question.pergunta}</p>

              <div className="space-y-3">
                {(['A', 'B', 'C', 'D', 'E'] as const).map(letter => {
                  const isUserAnswer = userAnswer === letter;
                  const isCorrectAnswer = question.correta === letter;

                  let bgColor = 'bg-white';
                  let borderColor = 'border-slate-200';
                  let textColor = 'text-slate-700';
                  let icon = null;

                  if (isCorrectAnswer) {
                    bgColor = 'bg-green-100';
                    borderColor = 'border-green-400';
                    textColor = 'text-green-800';
                    icon = <CheckCircle2 className="text-green-600" size={18} />;
                  } else if (isUserAnswer && !isCorrect) {
                    bgColor = 'bg-red-100';
                    borderColor = 'border-red-400';
                    textColor = 'text-red-800';
                    icon = <XCircle className="text-red-600" size={18} />;
                  }

                  return (
                    <div
                      key={letter}
                      className={`${bgColor} ${borderColor} border-2 p-4 rounded-lg flex items-start justify-between`}
                    >
                      <div>
                        <span className={`font-bold mr-3 ${isUserAnswer && !isCorrect ? 'text-red-500' : isCorrectAnswer ? 'text-green-600' : 'text-slate-400'}`}>
                          {letter})
                        </span>
                        <span className={textColor}>{question.alternativas[letter]}</span>
                      </div>
                      {icon}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="fixed bottom-0 left-72 right-0 bg-white border-t border-slate-200 px-8 py-4 shadow-lg">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={handleNewTraining}
            className="w-full flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-xl font-semibold transition-all shadow-lg hover:shadow-orange-500/25"
          >
            <RotateCcw size={20} />
            Fazer novo treino
          </button>
        </div>
      </div>
    </div>
  );
}
