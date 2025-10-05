import { useState, useEffect } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { HomeScreen } from './components/HomeScreen';
import { QuizGenerator } from './components/QuizGenerator';
import { QuizScreen } from './components/QuizScreen';
import { ScoreSummary } from './components/ScoreSummary';
import { LearnScreen } from './components/LearnScreen';
import { Leaderboard } from './components/Leaderboard';
import { Question, Category } from './types/quiz';
import { getRandomQuestions, getRandomMixedQuestions } from './data/questions';

type Screen = 
  | 'splash' 
  | 'home' 
  | 'quiz-generator' 
  | 'quiz' 
  | 'score-summary' 
  | 'learn' 
  | 'leaderboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<boolean[]>([]);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const handleSplashComplete = () => {
    setCurrentScreen('home');
  };

  const handleStartQuiz = () => {
    setCurrentScreen('quiz-generator');
  };

  const handleRandomQuiz = () => {
    const questions = getRandomMixedQuestions(5);
    setCurrentQuestions(questions);
    setCurrentScreen('quiz');
  };

  const handleGenerateQuiz = (category: Category) => {
    const questions = getRandomQuestions(category, 5);
    setCurrentQuestions(questions);
    setCurrentScreen('quiz');
  };

  const handleQuizComplete = (score: number, answers: boolean[]) => {
    setQuizScore(score);
    setQuizAnswers(answers);
    setCurrentScreen('score-summary');
  };

  const handleRetryQuiz = () => {
    setCurrentScreen('quiz-generator');
  };

  const handleBackToHome = () => {
    setCurrentScreen('home');
  };

  const handleLearn = () => {
    setCurrentScreen('learn');
  };

  const handleLeaderboard = () => {
    setCurrentScreen('leaderboard');
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className="size-full">
      {currentScreen === 'splash' && (
        <SplashScreen onComplete={handleSplashComplete} />
      )}

      {currentScreen === 'home' && (
        <HomeScreen
          onStartQuiz={handleStartQuiz}
          onRandomQuiz={handleRandomQuiz}
          onLearn={handleLearn}
          onLeaderboard={handleLeaderboard}
          isDark={isDark}
          toggleTheme={toggleTheme}
        />
      )}

      {currentScreen === 'quiz-generator' && (
        <QuizGenerator
          onBack={handleBackToHome}
          onGenerate={handleGenerateQuiz}
        />
      )}

      {currentScreen === 'quiz' && (
        <QuizScreen
          questions={currentQuestions}
          onComplete={handleQuizComplete}
          onQuit={handleBackToHome}
        />
      )}

      {currentScreen === 'score-summary' && (
        <ScoreSummary
          score={quizScore}
          totalQuestions={currentQuestions.length}
          correctAnswers={quizAnswers.filter(Boolean).length}
          onRetry={handleRetryQuiz}
          onHome={handleBackToHome}
          onLearn={handleLearn}
        />
      )}

      {currentScreen === 'learn' && (
        <LearnScreen onBack={handleBackToHome} />
      )}

      {currentScreen === 'leaderboard' && (
        <Leaderboard onBack={handleBackToHome} />
      )}
    </div>
  );
}
