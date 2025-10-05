import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, Users, ScissorsLineDashed, Award } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Question, QuizState } from '../types/quiz';
import { FeedbackModal } from './FeedbackModal';

interface QuizScreenProps {
  questions: Question[];
  onComplete: (score: number, answers: boolean[]) => void;
  onQuit: () => void;
}

export function QuizScreen({ questions, onComplete, onQuit }: QuizScreenProps) {
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestionIndex: 0,
    score: 0,
    answers: [],
    lifelinesUsed: {
      fiftyFifty: false,
      hint: false,
      askExpert: false,
    },
    timeRemaining: 30,
  });

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);

  const currentQuestion = questions[quizState.currentQuestionIndex];

  // Timer
  useEffect(() => {
    if (showFeedback) return;

    const timer = setInterval(() => {
      setQuizState((prev) => {
        if (prev.timeRemaining <= 1) {
          handleTimeout();
          return prev;
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [quizState.currentQuestionIndex, showFeedback]);

  const handleTimeout = () => {
    setIsCorrect(false);
    setShowFeedback(true);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null || showFeedback) return;
    setSelectedAnswer(answerIndex);

    const correct = answerIndex === currentQuestion.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setQuizState((prev) => ({
        ...prev,
        score: prev.score + (prev.timeRemaining * 10),
      }));
    }

    setTimeout(() => {
      setShowFeedback(true);
    }, 500);
  };

  const handleNextQuestion = () => {
    const newAnswers = [...quizState.answers, isCorrect];
    
    if (quizState.currentQuestionIndex < questions.length - 1) {
      setQuizState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        answers: newAnswers,
        timeRemaining: 30,
      }));
      setSelectedAnswer(null);
      setShowFeedback(false);
      setEliminatedOptions([]);
    } else {
      onComplete(quizState.score, newAnswers);
    }
  };

  const useFiftyFifty = () => {
    if (quizState.lifelinesUsed.fiftyFifty || selectedAnswer !== null) return;

    const wrongOptions = [0, 1, 2, 3].filter((i) => i !== currentQuestion.correctAnswer);
    const toEliminate = wrongOptions.sort(() => Math.random() - 0.5).slice(0, 2);
    
    setEliminatedOptions(toEliminate);
    setQuizState((prev) => ({
      ...prev,
      lifelinesUsed: { ...prev.lifelinesUsed, fiftyFifty: true },
    }));
  };

  const useHint = () => {
    if (quizState.lifelinesUsed.hint) return;
    alert(`Hint: ${currentQuestion.fact.split('.')[0]}`);
    setQuizState((prev) => ({
      ...prev,
      lifelinesUsed: { ...prev.lifelinesUsed, hint: true },
    }));
  };

  const useAskExpert = () => {
    if (quizState.lifelinesUsed.askExpert) return;
    const options = ['A', 'B', 'C', 'D'];
    alert(`Expert suggests: Option ${options[currentQuestion.correctAnswer]}`);
    setQuizState((prev) => ({
      ...prev,
      lifelinesUsed: { ...prev.lifelinesUsed, askExpert: true },
    }));
  };

  const timePercentage = (quizState.timeRemaining / 30) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-teal-900 p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <div className="text-white">
              <p className="text-sm opacity-80">Question {quizState.currentQuestionIndex + 1}/{questions.length}</p>
              <p className="text-2xl">Score: {quizState.score}</p>
            </div>
          </div>
          <Button variant="outline" onClick={onQuit} className="text-white border-white/30">
            Quit
          </Button>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <Progress value={((quizState.currentQuestionIndex + 1) / questions.length) * 100} className="h-2 mb-2" />
          <div className="flex justify-between items-center">
            <p className="text-white/80 text-sm">Question Progress</p>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-yellow-400" />
              <p className="text-yellow-400">{quizState.score} points</p>
            </div>
          </div>
        </div>

        {/* Timer */}
        <motion.div
          className="mb-6"
          animate={{ scale: quizState.timeRemaining <= 5 ? [1, 1.05, 1] : 1 }}
          transition={{ duration: 0.5, repeat: quizState.timeRemaining <= 5 ? Infinity : 0 }}
        >
          <Card className={`p-4 ${quizState.timeRemaining <= 5 ? 'bg-red-500/20 border-red-500' : 'bg-white/10 border-white/20'}`}>
            <div className="flex items-center justify-between mb-2">
              <p className="text-white">Time Remaining</p>
              <p className={`text-2xl ${quizState.timeRemaining <= 5 ? 'text-red-400' : 'text-white'}`}>
                {quizState.timeRemaining}s
              </p>
            </div>
            <Progress 
              value={timePercentage} 
              className={`h-2 ${quizState.timeRemaining <= 5 ? 'bg-red-900' : ''}`}
            />
          </Card>
        </motion.div>

        {/* Lifelines */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <Button
            variant="outline"
            onClick={useFiftyFifty}
            disabled={quizState.lifelinesUsed.fiftyFifty || selectedAnswer !== null}
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 disabled:opacity-30"
          >
            <ScissorsLineDashed className="w-4 h-4 mr-2" />
            50:50
          </Button>
          <Button
            variant="outline"
            onClick={useHint}
            disabled={quizState.lifelinesUsed.hint}
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 disabled:opacity-30"
          >
            <Lightbulb className="w-4 h-4 mr-2" />
            Hint
          </Button>
          <Button
            variant="outline"
            onClick={useAskExpert}
            disabled={quizState.lifelinesUsed.askExpert}
            className="bg-white/10 border-white/30 text-white hover:bg-white/20 disabled:opacity-30"
          >
            <Users className="w-4 h-4 mr-2" />
            Expert
          </Button>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={quizState.currentQuestionIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="p-6 md:p-8 mb-6 bg-white dark:bg-slate-800">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-full text-sm">
                  {currentQuestion.category}
                </span>
              </div>
              <h2 className="mb-6">{currentQuestion.question}</h2>

              {/* Options */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option, index) => {
                  const isEliminated = eliminatedOptions.includes(index);
                  const isSelected = selectedAnswer === index;
                  const isCorrectOption = index === currentQuestion.correctAnswer;
                  const showResult = selectedAnswer !== null;

                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ 
                        opacity: isEliminated ? 0.3 : 1, 
                        scale: isEliminated ? 0.95 : 1 
                      }}
                      whileHover={{ scale: isEliminated || selectedAnswer !== null ? 1 : 1.02 }}
                    >
                      <Card
                        className={`p-4 cursor-pointer transition-all duration-300 ${
                          isEliminated
                            ? 'opacity-50 cursor-not-allowed'
                            : showResult
                            ? isCorrectOption
                              ? 'bg-green-500 text-white border-green-600'
                              : isSelected
                              ? 'bg-red-500 text-white border-red-600'
                              : ''
                            : isSelected
                            ? 'bg-blue-500 text-white border-blue-600'
                            : 'hover:border-emerald-400'
                        }`}
                        onClick={() => !isEliminated && handleAnswerSelect(index)}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                            showResult && isCorrectOption
                              ? 'bg-white text-green-500'
                              : showResult && isSelected
                              ? 'bg-white text-red-500'
                              : isSelected
                              ? 'bg-white text-blue-500'
                              : 'bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300'
                          }`}>
                            {['A', 'B', 'C', 'D'][index]}
                          </div>
                          <p className={`${isEliminated ? 'line-through' : ''}`}>{option}</p>
                        </div>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Mascot */}
        <motion.div
          className="text-center"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-6xl">🌳</p>
        </motion.div>
      </div>

      {/* Feedback Modal */}
      <FeedbackModal
        isOpen={showFeedback}
        isCorrect={isCorrect}
        fact={currentQuestion.fact}
        onNext={handleNextQuestion}
        isLastQuestion={quizState.currentQuestionIndex === questions.length - 1}
      />
    </div>
  );
}
