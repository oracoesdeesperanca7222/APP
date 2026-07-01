import { useState, useMemo } from 'react';
import { Zap, Check, BookOpen, Calculator, Monitor, Brain, Scale, Gavel, Newspaper, Globe, LucideIcon } from 'lucide-react';
import { Subject, Question } from '../types';
import { questions } from '../data/questions';

interface GerenciadorProps {
  onStartTraining: (selectedQuestions: Question[]) => void;
  subjects: Subject[];
}

const iconMap: Record<string, LucideIcon> = {
  BookOpen,
  Calculator,
  Monitor,
  Brain,
  Scale,
  Gavel,
  Newspaper,
  Globe
};

const quantityOptions = [1, 2, 5, 10, 15, 20];

export function Gerenciador({ onStartTraining, subjects }: GerenciadorProps) {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedQuantity, setSelectedQuantity] = useState<number>(5);

  const subjectsWithQuestions = useMemo(() => {
    return subjects.map(subject => ({
      ...subject,
      questionCount: questions.filter(q => q.materia === subject.id).length
    })).filter(s => s.questionCount > 0);
  }, [subjects]);

  const availableQuestions = useMemo(() => {
    if (selectedSubjects.length === 0) return 0;
    return questions.filter(q => selectedSubjects.includes(q.materia)).length;
  }, [selectedSubjects]);

  const availableQuantities = useMemo(() => {
    return quantityOptions.filter(q => q <= availableQuestions);
  }, [availableQuestions]);

  const toggleSubject = (subjectId: string) => {
    setSelectedSubjects(prev =>
      prev.includes(subjectId)
        ? prev.filter(id => id !== subjectId)
        : [...prev, subjectId]
    );
  };

  const selectAll = () => {
    if (selectedSubjects.length === subjectsWithQuestions.length) {
      setSelectedSubjects([]);
    } else {
      setSelectedSubjects(subjectsWithQuestions.map(s => s.id));
    }
  };

  const handleGenerateTraining = () => {
    const pool = questions.filter(q => selectedSubjects.includes(q.materia));
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, selectedQuantity);
    onStartTraining(selected);
  };

  // Adjust quantity if it exceeds available questions
  const validQuantity = Math.min(selectedQuantity, availableQuestions);

  return (
    <div className="min-h-screen bg-[#f5f6fa] p-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Gerenciador de Questões</h1>
          <p className="text-slate-500">Selecione as matérias e defina quantas questões quer responder.</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-slate-700">Escolha as matérias</h2>
            <button
              onClick={selectAll}
              className="text-sm text-orange-500 hover:text-orange-600 font-medium"
            >
              {selectedSubjects.length === subjectsWithQuestions.length
                ? 'Desmarcar todas'
                : 'Selecionar todas'}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {subjects.map(subject => {
              const count = questions.filter(q => q.materia === subject.id).length;
              const isSelected = selectedSubjects.includes(subject.id);
              const Icon = iconMap[subject.icon] || BookOpen;

              return (
                <button
                  key={subject.id}
                  onClick={() => count > 0 && toggleSubject(subject.id)}
                  disabled={count === 0}
                  className={`relative flex items-center gap-3 p-4 rounded-lg border-2 transition-all text-left ${
                    count === 0
                      ? 'bg-slate-50 border-slate-100 cursor-not-allowed opacity-50'
                      : isSelected
                        ? 'bg-orange-50 border-orange-400'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                      <Check size={12} className="text-white" />
                    </div>
                  )}
                  <div className={`w-10 h-10 ${count > 0 ? subject.bgColor : 'bg-slate-100'} rounded-lg flex items-center justify-center`}>
                    <Icon className={count > 0 ? subject.color : 'text-slate-400'} size={20} />
                  </div>
                  <div>
                    <p className={`font-medium ${count > 0 ? 'text-slate-800' : 'text-slate-400'}`}>
                      {subject.name}
                    </p>
                    <p className={`text-sm ${count > 0 ? 'text-slate-500' : 'text-slate-400'}`}>
                      {count > 0 ? `${count} questões` : 'Em breve'}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-6">
          <h2 className="text-lg font-semibold text-slate-700 mb-4">Quantidade de questões</h2>

          <div className="flex flex-wrap gap-3 mb-4">
            {quantityOptions.map(qty => {
              const isAvailable = availableQuantities.includes(qty);
              const isSelected = validQuantity === qty && selectedSubjects.length > 0;

              return (
                <button
                  key={qty}
                  onClick={() => isAvailable && setSelectedQuantity(qty)}
                  disabled={!isAvailable || selectedSubjects.length === 0}
                  className={`w-14 h-14 rounded-lg font-bold text-lg transition-all ${
                    selectedSubjects.length === 0 || !isAvailable
                      ? 'bg-slate-50 text-slate-300 cursor-not-allowed'
                      : isSelected
                        ? 'bg-orange-500 text-white shadow-lg'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {qty}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-slate-500">
            {selectedSubjects.length === 0
              ? 'Selecione ao menos uma matéria para continuar.'
              : `${availableQuestions} questões disponíveis nas matérias selecionadas.`}
          </p>
        </div>

        <button
          onClick={handleGenerateTraining}
          disabled={selectedSubjects.length === 0 || availableQuestions === 0}
          className={`w-full flex items-center justify-center gap-2 py-4 rounded-xl font-semibold text-lg transition-all ${
            selectedSubjects.length === 0 || availableQuestions === 0
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-orange-500/25'
          }`}
        >
          <Zap size={22} />
          Gerar Treino
        </button>
      </div>
    </div>
  );
}
