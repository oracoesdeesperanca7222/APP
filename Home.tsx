import { BookOpen, Calculator, Monitor, Brain, Scale, Gavel, Newspaper, Globe, Zap, ChevronRight, LucideIcon, FileText, Layers, BookMarked } from 'lucide-react';
import { Subject, Screen } from '../types';
import { questions } from '../data/questions';

interface HomeProps {
  onNavigate: (screen: Screen) => void;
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

export function Home({ onNavigate, subjects }: HomeProps) {
  const totalQuestions = questions.length;
  const totalSubjects = subjects.length;
  const activeSubjects = subjects.filter(s => questions.filter(q => q.materia === s.id).length > 0).length;

  const getQuestionCount = (subjectId: string): number => {
    return questions.filter(q => q.materia === subjectId).length;
  };

  return (
    <div className="min-h-screen bg-[#f5f6fa] p-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          <div className="lg:col-span-2 bg-gradient-to-br from-[#0f1729] to-[#1a2744] rounded-2xl p-8 text-white">
            <h2 className="text-4xl font-bold mb-4 leading-tight">
              Treine como quem<br />vai passar.
            </h2>
            <p className="text-slate-300 text-lg mb-6 max-w-lg">
              Pratique com questões reais de concursos, organize seus estudos por matéria e acompanhe sua evolução.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('gerenciador')}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-orange-500/25"
              >
                <Zap size={20} />
                Gerar Treino
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                <FileText className="text-blue-600" size={24} />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-800">{totalQuestions}</p>
                <p className="text-sm text-slate-500">Questões cadastradas</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center">
                <Layers className="text-emerald-600" size={24} />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-800">{totalSubjects}</p>
                <p className="text-sm text-slate-500">Matérias disponíveis</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex items-center gap-4">
              <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center">
                <BookMarked className="text-orange-600" size={24} />
              </div>
              <div>
                <p className="text-3xl font-bold text-slate-800">{activeSubjects}</p>
                <p className="text-sm text-slate-500">Matérias ativas</p>
              </div>
            </div>
          </div>
        </div>

        <div id="materias">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Matérias</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {subjects.map(subject => {
              const count = getQuestionCount(subject.id);
              const Icon = iconMap[subject.icon] || BookOpen;

              return (
                <div
                  key={subject.id}
                  className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all group"
                >
                  <div className={`w-12 h-12 ${subject.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className={subject.color} size={24} />
                  </div>
                  <h4 className="font-semibold text-slate-800 mb-1">{subject.name}</h4>
                  <p className="text-sm text-slate-500 mb-4 line-clamp-2">{subject.description}</p>
                  <div className="flex items-center justify-between">
                    {count > 0 ? (
                      <span className="bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded-md font-medium">
                        {count} questões
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400 italic">Em breve</span>
                    )}
                    {count > 0 && (
                      <button
                        onClick={() => onNavigate('gerenciador')}
                        className="text-slate-400 group-hover:text-orange-500 transition-colors"
                      >
                        <ChevronRight size={20} />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
