import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface FeedbackModalProps {
  isOpen: boolean;
  isCorrect: boolean;
  fact: string;
  onNext: () => void;
  isLastQuestion: boolean;
}

export function FeedbackModal({ isOpen, isCorrect, fact, onNext, isLastQuestion }: FeedbackModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={onNext}
        >
          <motion.div
            initial={{ scale: 0.8, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.8, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="max-w-md w-full p-8 text-center">
              {/* Icon */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: isCorrect ? 0 : [0, -10, 10, -10, 0] }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="mb-6"
              >
                {isCorrect ? (
                  <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto" />
                ) : (
                  <XCircle className="w-20 h-20 text-red-500 mx-auto" />
                )}
              </motion.div>

              {/* Message */}
              <motion.h2
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className={`mb-4 ${isCorrect ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}
              >
                {isCorrect ? 'Great Job! 🎉' : 'Try Again! 💪'}
              </motion.h2>

              {/* Fact */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mb-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-900"
              >
                <div className="flex items-start gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-blue-700 dark:text-blue-400">Did you know?</p>
                </div>
                <p className="text-sm text-blue-600 dark:text-blue-300">{fact}</p>
              </motion.div>

              {/* Next Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <Button
                  onClick={onNext}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white"
                  size="lg"
                >
                  {isLastQuestion ? 'View Results' : 'Next Question'}
                </Button>
              </motion.div>

              {/* Mascot */}
              <motion.div
                className="mt-6 text-4xl"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }}
              >
                {isCorrect ? '🌳' : '💧'}
              </motion.div>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
