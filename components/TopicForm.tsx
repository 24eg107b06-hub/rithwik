
import React, { useState } from 'react';
import { PythonIcon } from './icons';

interface TopicFormProps {
  onGenerate: (topic: string) => void;
  isLoading: boolean;
}

const exampleTopics = ["List Comprehensions", "Decorators", "Asyncio", "Data Classes", "Generators vs Iterators"];

const TopicForm: React.FC<TopicFormProps> = ({ onGenerate, isLoading }) => {
  const [topic, setTopic] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (topic.trim() && !isLoading) {
      onGenerate(topic);
    }
  };
  
  const handleExampleClick = (example: string) => {
    setTopic(example);
    if (!isLoading) {
        onGenerate(example);
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 shadow-2xl shadow-slate-950/50">
        <div className="flex flex-col items-center text-center mb-8">
            <PythonIcon className="h-20 w-20 mb-4" />
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-emerald-400">
            AI Python Quiz Master
          </h1>
          <p className="mt-2 text-slate-400">
            Enter a Python topic and let AI generate a quiz for you.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., 'Python Dictionaries', 'Object-Oriented Programming'"
            className="w-full px-4 py-3 bg-slate-900 border-2 border-slate-700 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-all duration-300 outline-none text-lg"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !topic.trim()}
            className="w-full text-lg font-semibold px-6 py-3 rounded-lg bg-sky-500 text-white hover:bg-sky-600 disabled:bg-slate-600 disabled:cursor-not-allowed transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
          >
            {isLoading ? 'Generating...' : 'Generate Quiz'}
          </button>
        </form>
        <div className="mt-6 text-center">
            <p className="text-slate-500 text-sm mb-3">Or try an example:</p>
            <div className="flex flex-wrap gap-2 justify-center">
                {exampleTopics.map(ex => (
                    <button key={ex} onClick={() => handleExampleClick(ex)} disabled={isLoading} className="text-xs bg-slate-700 hover:bg-slate-600 text-slate-300 font-medium py-1 px-3 rounded-full transition-colors duration-200 disabled:opacity-50">
                        {ex}
                    </button>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default TopicForm;
