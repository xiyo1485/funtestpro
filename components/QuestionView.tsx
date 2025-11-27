import React, { useState, useEffect } from 'react';
import { Question } from '../types';
import { Button } from './Button';
import { ProgressBar } from './ProgressBar';

interface QuestionViewProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (score: number) => void;
}

export const QuestionView: React.FC<QuestionViewProps> = ({ 
  question, 
  currentIndex, 
  totalQuestions, 
  onAnswer 
}) => {
  const [animating, setAnimating] = useState(false);

  // Reset animation state when question changes
  useEffect(() => {
    setAnimating(true);
    const timer = setTimeout(() => setAnimating(false), 500);
    return () => clearTimeout(timer);
  }, [question.id]);

  const handleSelect = (score: number) => {
    onAnswer(score);
  };

  return (
    <div className="max-w-2xl mx-auto w-full px-4">
      <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 min-h-[500px] flex flex-col relative overflow-hidden">
        
        {/* Top Decoration */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500"></div>

        <div className="mb-8">
          <ProgressBar current={currentIndex + 1} total={totalQuestions} />
        </div>

        <div className={`flex-1 flex flex-col justify-center transition-all duration-300 ${animating ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 leading-tight">
            {question.text}
          </h2>

          <div className="space-y-4">
            {question.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(option.score)}
                className="w-full text-left p-5 rounded-2xl border-2 border-gray-100 hover:border-indigo-500 hover:bg-indigo-50 transition-all duration-200 group flex items-center justify-between active:scale-[0.98]"
              >
                <span className="text-lg text-gray-700 font-medium group-hover:text-indigo-700">
                  {option.text}
                </span>
                <span className="w-6 h-6 rounded-full border-2 border-gray-300 group-hover:border-indigo-500 flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </span>
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-8 text-center text-gray-400 text-sm">
          点击选项自动进入下一题
        </div>
      </div>
    </div>
  );
};