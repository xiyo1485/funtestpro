import React, { useRef } from 'react';
import { ResultType, Quiz } from '../types';
import { Button } from './Button';
import { Share2, RefreshCw, Home, Download } from 'lucide-react';

interface ResultViewProps {
  result: ResultType;
  quiz: Quiz;
  score: number;
  onRetake: () => void;
  onHome: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ 
  result, 
  quiz, 
  onRetake, 
  onHome 
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Since we can't easily use html-to-image without npm in this strict format, 
  // we will just show a nice alert for the share button or simulate behavior.
  const handleShare = () => {
    alert("截图功能需使用浏览器自带截图工具。\n\n手机用户请直接截屏分享！");
  };

  return (
    <div className="max-w-md mx-auto w-full px-4 pb-12 fade-in">
      
      {/* Result Card - Designed to be screenshotted */}
      <div 
        ref={cardRef}
        className="bg-white rounded-3xl shadow-2xl overflow-hidden mb-8 relative border border-gray-100"
      >
        <div className={`h-32 bg-gradient-to-br ${quiz.colorFrom} ${quiz.colorTo} relative flex items-center justify-center`}>
            {/* Decorative circles */}
            <div className="absolute top-[-20%] left-[-10%] w-32 h-32 rounded-full bg-white opacity-20"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-24 h-24 rounded-full bg-white opacity-20"></div>
            
            <h1 className="text-3xl font-bold text-white tracking-wide relative z-10 drop-shadow-md">
                {quiz.title}
            </h1>
        </div>

        <div className="p-8 text-center -mt-10 relative z-10">
          <div className="bg-white rounded-2xl shadow-lg p-2 inline-block mb-6">
             <img 
               src={`https://picsum.photos/seed/${result.imageKeyword}/150/150`} 
               alt="Result" 
               className="w-32 h-32 rounded-xl object-cover"
             />
          </div>

          <div className={`inline-block px-4 py-1.5 rounded-full text-white text-sm font-bold mb-4 ${result.tagColor}`}>
            鉴定结果
          </div>

          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
            {result.title}
          </h2>

          <div className="bg-gray-50 rounded-xl p-5 mb-6 text-left">
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              {result.description}
            </p>
          </div>

          {/* Decoration for screenshot branding */}
          <div className="border-t border-gray-100 pt-4 flex justify-between items-center text-gray-400 text-xs uppercase tracking-widest">
            <span>FunTest Pro</span>
            <span>ID: {Math.floor(Math.random() * 10000)}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button 
            variant="primary" 
            fullWidth 
            onClick={handleShare}
            className="shadow-xl shadow-indigo-200"
        >
          <Share2 className="mr-2 h-5 w-5" />
          保存/分享结果
        </Button>

        <div className="grid grid-cols-2 gap-3">
            <Button variant="secondary" onClick={onRetake}>
                <RefreshCw className="mr-2 h-4 w-4" />
                重测
            </Button>
            <Button variant="secondary" onClick={onHome}>
                <Home className="mr-2 h-4 w-4" />
                回首页
            </Button>
        </div>
      </div>
    </div>
  );
};