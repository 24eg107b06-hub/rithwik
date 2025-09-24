
import React, { useState, useEffect } from 'react';
import { Question } from '../types';

interface QuizProps {
  quiz: Question[];
  topic: string;
  onSubmit: (answers: Record<number, string>) => void;
  isLoading: boolean;
}

const Quiz: React.FC<QuizProps> = ({ quiz, topic, onSubmit, isLoading }) => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const handleAnswerSelect = (option: string) => {
    setAnswers(prev => ({ ...prev, [currentQuestionIndex]: option }));
  };

  const handleNext = () => {
      if(currentQuestionIndex < quiz.length - 1) {
          setCurrentQuestionIndex(prev => prev + 1);
      }
  };

  const handleBack = () => {
    if(currentQuestionIndex > 0) {
        setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (!isLoading) {
        onSubmit(answers);
    }
  };

  const progress = ((currentQuestionIndex + 1) / quiz.length) * 100;
  const currentQuestion = quiz[currentQuestionIndex];
  const allQuestionsAnswered = Object.keys(answers).length === quiz.length;


  return (
    <div className="w-full max-w-3xl mx-auto animate-fade-in">
        <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl shadow-slate-950/50">
            <h2 className="text-3xl font-bold text-center mb-2 text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-emerald-400">Python Quiz: <span className="capitalize">{topic}</span></h2>
            <p className="text-center text-slate-400 mb-6">Question {currentQuestionIndex + 1} of {quiz.length}</p>
            
            <div className="w-full bg-slate-700 rounded-full h-2.5 mb-8">
                <div className="bg-sky-500 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.3s ease-in-out' }}></div>
            </div>

            <div>
                <p className="text-xl font-semibold mb-6 text-slate-200">{currentQuestion.question}</p>
                <div className="space-y-4">
                    {currentQuestion.options.map((option, index) => (
                        <label key={index} className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${answers[currentQuestionIndex] === option ? 'bg-sky-900/50 border-sky-500' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}`}>
                            <input
                                type="radio"
                                name={`question-${currentQuestionIndex}`}
                                value={option}
                                checked={answers[currentQuestionIndex] === option}
                                onChange={() => handleAnswerSelect(option)}
                                className="hidden"
                            />
                             <span className={`w-6 h-6 rounded-full border-2 flex-shrink-0 mr-4 flex items-center justify-center ${answers[currentQuestionIndex] === option ? 'border-sky-500' : 'border-slate-500'}`}>
                                {answers[currentQuestionIndex] === option && <span className="w-3 h-3 bg-sky-500 rounded-full"></span>}
                            </span>
                            <span className="text-slate-300">{option}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="flex justify-between mt-8">
                <button onClick={handleBack} disabled={currentQuestionIndex === 0} className="px-6 py-2 font-semibold rounded-lg bg-slate-700 hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">Back</button>
                
                {currentQuestionIndex < quiz.length - 1 ? (
                    <button onClick={handleNext} disabled={answers[currentQuestionIndex] === undefined} className="px-6 py-2 font-semibold rounded-lg bg-sky-500 hover:bg-sky-600 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors">Next</button>
                ) : (
                    <button onClick={handleSubmit} disabled={!allQuestionsAnswered || isLoading} className="px-6 py-2 font-semibold rounded-lg bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors">
                        {isLoading ? 'Grading...' : 'Submit Answers'}
                    </button>
                )}
            </div>
        </div>
    </div>
  );
};

export default Quiz;
