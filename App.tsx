import { useState } from 'react';
import { Topbar } from './components/Topbar';
import { Home } from './components/Home';
import { Gerenciador } from './components/Gerenciador';
import { TelaRespostas } from './components/TelaRespostas';
import { TelaResultado } from './components/TelaResultado';
import { subjects } from './data/subjects';
import { Screen, Question, UserAnswer } from './types';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [trainingQuestions, setTrainingQuestions] = useState<Question[]>([]);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleStartTraining = (questions: Question[]) => {
    setTrainingQuestions(questions);
    setUserAnswers(questions.map(q => ({ questionId: q.id, selectedAnswer: null })));
    setCurrentScreen('respostas');
  };

  const handleAnswer = (questionId: number, answer: 'A' | 'B' | 'C' | 'D' | 'E') => {
    setUserAnswers(prev =>
      prev.map(a =>
        a.questionId === questionId
          ? { ...a, selectedAnswer: answer }
          : a
      )
    );
  };

  const handleReset = () => {
    setTrainingQuestions([]);
    setUserAnswers([]);
  };

  return (
    <div className="min-h-screen">
      <Topbar onNavigate={handleNavigate} />
      <main>
        {currentScreen === 'home' && (
          <Home onNavigate={handleNavigate} subjects={subjects} />
        )}
        {currentScreen === 'gerenciador' && (
          <Gerenciador
            onStartTraining={handleStartTraining}
            subjects={subjects}
          />
        )}
        {currentScreen === 'respostas' && (
          <TelaRespostas
            questions={trainingQuestions}
            userAnswers={userAnswers}
            onAnswer={handleAnswer}
            onNavigate={handleNavigate}
          />
        )}
        {currentScreen === 'resultado' && (
          <TelaResultado
            questions={trainingQuestions}
            userAnswers={userAnswers}
            onNavigate={handleNavigate}
            onReset={handleReset}
          />
        )}
      </main>
    </div>
  );
}

export default App;
