import { motion } from 'motion/react';
import { Play, Shuffle, BookOpen, Trophy, Settings, Moon, Sun } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface HomeScreenProps {
  onStartQuiz: () => void;
  onRandomQuiz: () => void;
  onLearn: () => void;
  onLeaderboard: () => void;
  isDark: boolean;
  toggleTheme: () => void;
}

export function HomeScreen({ 
  onStartQuiz, 
  onRandomQuiz, 
  onLearn, 
  onLeaderboard,
  isDark,
  toggleTheme 
}: HomeScreenProps) {
  const menuItems = [
    {
      icon: Play,
      title: 'Start Quiz',
      description: 'Choose a category and test your knowledge',
      color: 'from-emerald-400 to-teal-500',
      onClick: onStartQuiz,
    },
    {
      icon: Shuffle,
      title: 'Random Quiz',
      description: 'Mix of all environmental topics',
      color: 'from-blue-400 to-cyan-500',
      onClick: onRandomQuiz,
    },
    {
      icon: BookOpen,
      title: 'Learn',
      description: 'Educational content and tips',
      color: 'from-green-400 to-emerald-500',
      onClick: onLearn,
    },
    {
      icon: Trophy,
      title: 'Leaderboard',
      description: 'View your achievements and scores',
      color: 'from-amber-400 to-orange-500',
      onClick: onLeaderboard,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      {/* Header */}
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center">
              <span className="text-2xl">🌍</span>
            </div>
            <div>
              <h1 className="text-emerald-700 dark:text-emerald-400">Eco Quiz Champion</h1>
              <p className="text-sm text-emerald-600 dark:text-emerald-500">Environmental Awareness Challenge</p>
            </div>
          </motion.div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="rounded-full"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
            <Button variant="outline" size="icon" className="rounded-full">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Welcome Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 mb-8 bg-gradient-to-r from-emerald-500 to-teal-500 border-0 text-white">
            <h2 className="text-white mb-2">Welcome, Earth Guardian! 🌱</h2>
            <p className="text-white/90">
              Ready to test your environmental knowledge? Every question you answer helps you become a better planet protector!
            </p>
          </Card>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {menuItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.1 }}
            >
              <Card
                className="p-6 cursor-pointer hover:shadow-xl transition-all duration-300 border-2 hover:scale-105 group"
                onClick={item.onClick}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 grid grid-cols-3 gap-4"
        >
          <Card className="p-4 text-center">
            <p className="text-2xl mb-1">🎯</p>
            <p className="text-sm text-muted-foreground">Quizzes Taken</p>
            <p>12</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl mb-1">⭐</p>
            <p className="text-sm text-muted-foreground">Total Score</p>
            <p>850</p>
          </Card>
          <Card className="p-4 text-center">
            <p className="text-2xl mb-1">🏆</p>
            <p className="text-sm text-muted-foreground">Achievements</p>
            <p>5/10</p>
          </Card>
        </motion.div>

        {/* Mascot */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.div
            className="inline-block text-6xl"
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            🌳
          </motion.div>
          <p className="text-sm text-muted-foreground mt-2">Eco, your quiz companion!</p>
        </motion.div>
      </div>
    </div>
  );
}
