
import React, { useState, useCallback, useMemo } from 'react';
import { AppState, Question, GradingResult } from './types';
import { generateQuiz, gradeQuiz } from './services/geminiService';
import TopicForm from './components/TopicForm';
import Quiz from './components/Quiz';
import Results from './components/Results';
import LoadingSpinner from './components/LoadingSpinner';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.TOPIC_SELECTION);
  const [topic, setTopic] = useState<string>('');
  const [quiz, setQuiz] = useState<Question[] | null>(null);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [gradingResult, setGradingResult] = useState<GradingResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateQuiz = useCallback(async (selectedTopic: string) => {
    setTopic(selectedTopic);
    setAppState(AppState.GENERATING_QUIZ);
    setError(null);
    try {
      const questions = await generateQuiz(selectedTopic);
      setQuiz(questions);
      setAppState(AppState.TAKING_QUIZ);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setAppState(AppState.TOPIC_SELECTION);
    }
  }, []);

  const handleQuizSubmit = useCallback(async (answers: Record<number, string>) => {
    if (!quiz) return;
    setUserAnswers(answers);
    setAppState(AppState.GRADING);
    setError(null);
    try {
      const result = await gradeQuiz(quiz, answers);
      setGradingResult(result);
      setAppState(AppState.RESULTS);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setAppState(AppState.TAKING_QUIZ);
    }
  }, [quiz]);

  const handleRestart = useCallback(() => {
    setAppState(AppState.TOPIC_SELECTION);
    setTopic('');
    setQuiz(null);
    setUserAnswers({});
    setGradingResult(null);
    setError(null);
  }, []);

  const isLoading = useMemo(() => 
    appState === AppState.GENERATING_QUIZ || appState === AppState.GRADING, 
    [appState]
  );
  
  const renderContent = () => {
    switch (appState) {
      case AppState.GENERATING_QUIZ:
        return <LoadingSpinner message={`Generating quiz on "${topic}"...`} />;
      case AppState.GRADING:
        return <LoadingSpinner message="Grading your answers..." />;
      case AppState.TAKING_QUIZ:
        return quiz && <Quiz quiz={quiz} topic={topic} onSubmit={handleQuizSubmit} isLoading={isLoading} />;
      case AppState.RESULTS:
        return gradingResult && <Results result={gradingResult} onRestart={handleRestart} />;
      case AppState.TOPIC_SELECTION:
      default:
        return <TopicForm onGenerate={handleGenerateQuiz} isLoading={isLoading} />;
    }
  };

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-900 bg-[radial-gradient(circle_at_top,_#1e293b,_#0f172a)]">
      {error && (
        <div className="w-full max-w-2xl bg-red-900/50 border border-red-700 text-red-200 px-4 py-3 rounded-lg mb-6 text-center" role="alert">
          <strong className="font-bold">Error: </strong>
          <span className="block sm:inline">{error}</span>
        </div>
      )}
      {renderContent()}
    </main>
  );
};

export default App;
