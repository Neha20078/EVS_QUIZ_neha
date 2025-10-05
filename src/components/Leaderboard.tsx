import { motion } from 'motion/react';
import { ArrowLeft, Trophy, Medal, Crown } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface LeaderboardProps {
  onBack: () => void;
}

const mockLeaderboard = [
  { rank: 1, name: 'EcoChampion', score: 2850, avatar: '🌟', badges: 8 },
  { rank: 2, name: 'GreenWarrior', score: 2640, avatar: '🌳', badges: 7 },
  { rank: 3, name: 'PlanetSaver', score: 2420, avatar: '🌍', badges: 6 },
  { rank: 4, name: 'NatureGuard', score: 2180, avatar: '🍃', badges: 5 },
  { rank: 5, name: 'You', score: 850, avatar: '🌱', badges: 3 },
  { rank: 6, name: 'EcoFriend', score: 720, avatar: '💧', badges: 2 },
  { rank: 7, name: 'TreeHugger', score: 650, avatar: '🌲', badges: 2 },
  { rank: 8, name: 'OceanCare', score: 580, avatar: '🌊', badges: 1 },
];

export function Leaderboard({ onBack }: LeaderboardProps) {
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-6 h-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-6 h-6 text-gray-400" />;
    if (rank === 3) return <Medal className="w-6 h-6 text-amber-600" />;
    return <Trophy className="w-6 h-6 text-emerald-500" />;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'from-yellow-400 to-orange-500';
    if (rank === 2) return 'from-gray-300 to-gray-500';
    if (rank === 3) return 'from-amber-500 to-orange-600';
    return 'from-emerald-400 to-teal-500';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-emerald-700 dark:text-emerald-400">Leaderboard</h1>
            <p className="text-sm text-muted-foreground">Top environmental champions</p>
          </div>
        </div>

        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-end justify-center gap-4 mb-8">
            {/* 2nd Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1 text-center"
            >
              <Card className="p-4 bg-gradient-to-br from-gray-300 to-gray-500">
                <div className="text-4xl mb-2">{mockLeaderboard[1].avatar}</div>
                <p className="text-white mb-1">{mockLeaderboard[1].name}</p>
                <p className="text-sm text-white/80">{mockLeaderboard[1].score} pts</p>
              </Card>
              <div className="h-24 bg-gradient-to-br from-gray-300 to-gray-400 rounded-t-xl mt-2 flex items-center justify-center">
                <p className="text-2xl text-white">2</p>
              </div>
            </motion.div>

            {/* 1st Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex-1 text-center"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Crown className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
              </motion.div>
              <Card className="p-4 bg-gradient-to-br from-yellow-400 to-orange-500">
                <div className="text-5xl mb-2">{mockLeaderboard[0].avatar}</div>
                <p className="text-white mb-1">{mockLeaderboard[0].name}</p>
                <p className="text-sm text-white/90">{mockLeaderboard[0].score} pts</p>
              </Card>
              <div className="h-32 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-t-xl mt-2 flex items-center justify-center">
                <p className="text-3xl text-white">1</p>
              </div>
            </motion.div>

            {/* 3rd Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex-1 text-center"
            >
              <Card className="p-4 bg-gradient-to-br from-amber-500 to-orange-600">
                <div className="text-4xl mb-2">{mockLeaderboard[2].avatar}</div>
                <p className="text-white mb-1">{mockLeaderboard[2].name}</p>
                <p className="text-sm text-white/80">{mockLeaderboard[2].score} pts</p>
              </Card>
              <div className="h-20 bg-gradient-to-br from-amber-500 to-amber-600 rounded-t-xl mt-2 flex items-center justify-center">
                <p className="text-2xl text-white">3</p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Full Leaderboard */}
        <div className="space-y-3">
          {mockLeaderboard.map((entry, index) => (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
            >
              <Card className={`p-4 ${entry.name === 'You' ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-500' : ''}`}>
                <div className="flex items-center gap-4">
                  {/* Rank */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getRankColor(entry.rank)} flex items-center justify-center flex-shrink-0`}>
                    <span className="text-white">{entry.rank}</span>
                  </div>

                  {/* Avatar */}
                  <div className="text-3xl">{entry.avatar}</div>

                  {/* Info */}
                  <div className="flex-1">
                    <p className={entry.name === 'You' ? 'text-emerald-700 dark:text-emerald-400' : ''}>
                      {entry.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{entry.badges} achievements</p>
                  </div>

                  {/* Score */}
                  <div className="text-right">
                    <p className="text-xl">{entry.score}</p>
                    <p className="text-sm text-muted-foreground">points</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Motivation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <Card className="p-6 bg-gradient-to-r from-emerald-500 to-teal-500 border-0 text-white text-center">
            <h3 className="text-white mb-2">Keep Climbing! 🚀</h3>
            <p className="text-white/90 mb-4">
              Complete more quizzes and improve your score to reach the top of the leaderboard!
            </p>
            <Button
              onClick={onBack}
              className="bg-white text-emerald-600 hover:bg-gray-100"
            >
              Take Another Quiz
            </Button>
          </Card>
        </motion.div>

        {/* Mascot */}
        <motion.div
          className="text-center mt-8"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-6xl">🏆</p>
        </motion.div>
      </div>
    </div>
  );
}
