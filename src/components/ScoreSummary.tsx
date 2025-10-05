import { motion } from 'motion/react';
import { Trophy, Share2, RotateCcw, BookOpen, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';

interface ScoreSummaryProps {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  onRetry: () => void;
  onHome: () => void;
  onLearn: () => void;
}

export function ScoreSummary({ 
  score, 
  totalQuestions, 
  correctAnswers, 
  onRetry, 
  onHome,
  onLearn 
}: ScoreSummaryProps) {
  const percentage = (correctAnswers / totalQuestions) * 100;
  
  const getPerformanceMessage = () => {
    if (percentage === 100) return { text: 'Perfect Score! 🏆', color: 'text-yellow-500', emoji: '🌟' };
    if (percentage >= 80) return { text: 'Excellent Work! 🎉', color: 'text-green-500', emoji: '🌳' };
    if (percentage >= 60) return { text: 'Good Job! 👏', color: 'text-blue-500', emoji: '💧' };
    if (percentage >= 40) return { text: 'Nice Try! 💪', color: 'text-orange-500', emoji: '🌱' };
    return { text: 'Keep Learning! 📚', color: 'text-purple-500', emoji: '🌍' };
  };

  const performance = getPerformanceMessage();

  const achievements = [
    { id: 1, title: 'Quiz Starter', description: 'Complete your first quiz', earned: true },
    { id: 2, title: 'Fast Thinker', description: 'Answer with 25+ seconds remaining', earned: score > 500 },
    { id: 3, title: 'Eco Warrior', description: 'Score 80% or higher', earned: percentage >= 80 },
    { id: 4, title: 'Perfect Score', description: 'Get all answers correct', earned: percentage === 100 },
  ];

  const handleShare = () => {
    const text = `🌍 I scored ${score} points on Eco Quiz Champion! I got ${correctAnswers}/${totalQuestions} questions right. Can you beat my score?`;
    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text);
      alert('Score copied to clipboard!');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', bounce: 0.5 }}
            className="text-8xl mb-4"
          >
            {performance.emoji}
          </motion.div>
          <h1 className={performance.color}>{performance.text}</h1>
          <p className="text-muted-foreground">Quiz Complete!</p>
        </motion.div>

        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-8 mb-6 bg-gradient-to-r from-emerald-500 to-teal-500 border-0 text-white">
            <div className="text-center mb-6">
              <p className="text-white/80 mb-2">Your Score</p>
              <motion.p
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="text-6xl text-white mb-2"
              >
                {score}
              </motion.p>
              <p className="text-white/80">points</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-3xl mb-1">{correctAnswers}</p>
                <p className="text-sm text-white/80">Correct</p>
              </div>
              <div className="bg-white/10 rounded-lg p-4">
                <p className="text-3xl mb-1">{totalQuestions - correctAnswers}</p>
                <p className="text-sm text-white/80">Incorrect</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <p className="text-white/80 text-sm">Accuracy</p>
                <p className="text-white">{percentage.toFixed(0)}%</p>
              </div>
              <Progress value={percentage} className="h-3 bg-white/20" />
            </div>
          </Card>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <h3 className="mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-500" />
            Achievements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className={`p-4 ${achievement.earned ? 'bg-yellow-50 dark:bg-yellow-950 border-yellow-300 dark:border-yellow-700' : 'opacity-50'}`}>
                  <div className="flex items-center gap-3">
                    {achievement.earned ? (
                      <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                    ) : (
                      <Star className="w-8 h-8 text-gray-400" />
                    )}
                    <div>
                      <p className="text-sm mb-0.5">{achievement.title}</p>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
        >
          <Button
            size="lg"
            onClick={onRetry}
            className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Try Again
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={handleShare}
          >
            <Share2 className="w-5 h-5 mr-2" />
            Share Score
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={onLearn}
          >
            <BookOpen className="w-5 h-5 mr-2" />
            Learn More
          </Button>
        </motion.div>

        {/* Environmental Tip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <Card className="p-6 bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-900">
            <h4 className="text-green-700 dark:text-green-400 mb-3 flex items-center gap-2">
              🌱 Today's Green Tip
            </h4>
            <p className="text-sm text-green-600 dark:text-green-300">
              Small actions create big impacts! Try switching to reusable bags, bottles, and containers. 
              If every person reduced their plastic use by just 10%, we could save millions of tons from entering our oceans each year!
            </p>
          </Card>
        </motion.div>

        {/* Back Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-6"
        >
          <Button variant="ghost" onClick={onHome}>
            Return to Home
          </Button>
        </motion.div>

        {/* Mascot */}
        <motion.div
          className="text-center mt-6"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-6xl">🌍</p>
        </motion.div>
      </div>
    </div>
  );
}
