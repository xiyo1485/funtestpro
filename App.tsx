import React, { useState, useMemo } from 'react';
import { AppState, AppView, Quiz } from './types';
import { QUIZZES } from './data/quizContent';
import { QuizCard } from './components/QuizCard';
import { QuestionView } from './components/QuestionView';
import { ResultView } from './components/ResultView';
import { BrainCircuit, Search } from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    view: AppView.HOME,
    currentQuizId: null,
    answers: {},
    score: 0,
  });

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Helpers to reset state
  const resetQuiz = () => {
    setState(prev => ({ ...prev, answers: {}, score: 0 }));
    setCurrentQuestionIndex(0);
  };

  const goHome = () => {
    setState({
      view: AppView.HOME,
      currentQuizId: null,
      answers: {},
      score: 0
    });
    setCurrentQuestionIndex(0);
  };

  const startQuiz = (id: string) => {
    resetQuiz();
    setState(prev => ({
      ...prev,
      view: AppView.QUIZ,
      currentQuizId: id
    }));
  };

  const handleAnswer = (points: number) => {
    const currentQuiz = QUIZZES.find(q => q.id === state.currentQuizId);
    if (!currentQuiz) return;

    const newScore = state.score + points;
    
    // Check if last question
    if (currentQuestionIndex >= currentQuiz.questions.length - 1) {
      // Finished
      setState(prev => ({
        ...prev,
        score: newScore,
        view: AppView.RESULT
      }));
    } else {
      // Next question
      setState(prev => ({ ...prev, score: newScore }));
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  // Derived state
  const activeQuiz = useMemo(() => 
    QUIZZES.find(q => q.id === state.currentQuizId), 
  [state.currentQuizId]);

  const activeResult = useMemo(() => {
    if (!activeQuiz) return null;
    return activeQuiz.results.find(
      r => state.score >= r.minScore && state.score <= r.maxScore
    ) || activeQuiz.results[0]; // Fallback
  }, [activeQuiz, state.score]);


  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group" 
            onClick={goHome}
          >
            <div className="p-2 bg-indigo-600 rounded-lg text-white transition-transform group-hover:rotate-12">
              <BrainCircuit size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              FunTest Pro
            </span>
          </div>
          {state.view !== AppView.HOME && (
            <button 
                onClick={goHome}
                className="text-sm font-medium text-gray-500 hover:text-gray-900 px-3 py-1 rounded-full hover:bg-gray-100 transition-colors"
            >
                退出测试
            </button>
          )}
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 md:py-12">
        {/* VIEW: HOME */}
        {state.view === AppView.HOME && (
          <div className="fade-in">
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
                探索未知的自己
              </h1>
              <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                精选 15+ 趣味心理测试，涵盖智商、情商、性格等多维度解析。
                <br className="hidden md:block"/>
                快来测测看，只需 1 分钟！
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {QUIZZES.map(quiz => (
                <QuizCard 
                  key={quiz.id} 
                  quiz={quiz} 
                  onClick={startQuiz} 
                />
              ))}
            </div>
            
            <footer className="mt-16 text-center text-gray-400 text-sm">
                © 2024 FunTest Pro. 仅供娱乐，结果仅供参考。
            </footer>
          </div>
        )}

        {/* VIEW: QUIZ */}
        {state.view === AppView.QUIZ && activeQuiz && (
          <QuestionView
            question={activeQuiz.questions[currentQuestionIndex]}
            currentIndex={currentQuestionIndex}
            totalQuestions={activeQuiz.questions.length}
            onAnswer={handleAnswer}
          />
        )}

        {/* VIEW: RESULT */}
        {state.view === AppView.RESULT && activeQuiz && activeResult && (
          <ResultView
            result={activeResult}
            quiz={activeQuiz}
            score={state.score}
            onRetake={() => {
                resetQuiz();
                setState(prev => ({ ...prev, view: AppView.QUIZ }));
            }}
            onHome={goHome}
          />
        )}
      </main>
    </div>
  );
};

export default App;