
import React from 'react';
import { GradingResult } from '../types';
import { CheckCircleIcon, XCircleIcon } from './icons';

interface ResultsProps {
  result: GradingResult;
  onRestart: () => void;
}

const Results: React.FC<ResultsProps> = ({ result, onRestart }) => {
    const scorePercentage = (result.score / result.totalQuestions) * 100;

    let scoreColorClass;
    if (scorePercentage >= 80) {
        scoreColorClass = 'text-emerald-400';
    } else if (scorePercentage >= 50) {
        scoreColorClass = 'text-yellow-400';
    } else {
        scoreColorClass = 'text-red-400';
    }

  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl shadow-slate-950/50">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-emerald-400">Quiz Results</h2>
                <p className={`text-6xl font-bold my-4 ${scoreColorClass}`}>
                    {result.score} / {result.totalQuestions}
                </p>
                <p className="text-lg text-slate-300 mb-8">{result.overallFeedback}</p>
            </div>

            <div className="space-y-6">
                {result.feedback.map((item, index) => (
                    <div key={index} className={`p-6 rounded-lg border-2 ${item.isCorrect ? 'border-emerald-500/30' : 'border-red-500/30'} bg-slate-900`}>
                        <div className="flex items-start space-x-4">
                            {item.isCorrect ? 
                                <CheckCircleIcon className="w-6 h-6 text-emerald-500 flex-shrink-0 mt-1" /> :
                                <XCircleIcon className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                            }
                            <div>
                                <p className="font-semibold text-lg text-slate-200">{item.question}</p>
                                <p className={`mt-2 ${item.isCorrect ? 'text-slate-400' : 'text-red-400'}`}>
                                    Your answer: <span className="font-medium">{item.userAnswer}</span>
                                </p>
                                {!item.isCorrect && (
                                     <p className="mt-1 text-emerald-400">
                                        Correct answer: <span className="font-medium">{item.correctAnswer}</span>
                                    </p>
                                )}
                                <p className="mt-3 text-slate-400 border-l-2 border-slate-700 pl-3">
                                    {item.explanation}
                                </p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-10 text-center">
                <button 
                    onClick={onRestart}
                    className="text-lg font-semibold px-8 py-3 rounded-lg bg-sky-500 text-white hover:bg-sky-600 transform hover:scale-105 transition-all duration-300"
                >
                    Start New Quiz
                </button>
            </div>
        </div>
    </div>
  );
};

export default Results;
