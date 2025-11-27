import React from 'react';
import * as Icons from 'lucide-react';
import { Quiz } from '../types';

interface QuizCardProps {
  quiz: Quiz;
  onClick: (id: string) => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({ quiz, onClick }) => {
  // Dynamic Icon rendering
  const IconComponent = (Icons as any)[quiz.iconName] || Icons.HelpCircle;

  return (
    <div 
      onClick={() => onClick(quiz.id)}
      className="group relative bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 bounce-hover overflow-hidden"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${quiz.colorFrom} ${quiz.colorTo} opacity-10 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110`}></div>
      
      <div className={`inline-flex items-center justify-center p-3 rounded-2xl bg-gradient-to-br ${quiz.colorFrom} ${quiz.colorTo} text-white mb-4 shadow-md group-hover:rotate-6 transition-transform`}>
        <IconComponent size={24} />
      </div>

      <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-indigo-600 transition-colors">
        {quiz.title}
      </h3>
      
      <p className="text-sm text-gray-500 line-clamp-2 mb-4 h-10">
        {quiz.description}
      </p>

      <div className="flex items-center text-xs font-medium text-gray-400">
        <Icons.Zap size={12} className="mr-1" />
        {quiz.totalQuestions} 题
        <span className="mx-2">•</span>
        <Icons.Clock size={12} className="mr-1" />
        约 1-2 分钟
      </div>
      
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
        <div className="bg-indigo-600 text-white p-2 rounded-full shadow-lg">
           <Icons.ArrowRight size={16} />
        </div>
      </div>
    </div>
  );
};