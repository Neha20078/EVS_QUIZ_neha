import { motion } from 'motion/react';
import { ArrowLeft, Leaf, Droplet, Recycle, TreePine, Wind, Lightbulb } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

interface LearnScreenProps {
  onBack: () => void;
}

const topics = [
  {
    icon: Wind,
    title: 'Climate Action',
    color: 'from-orange-400 to-red-500',
    tips: [
      'Reduce, reuse, and recycle to minimize waste',
      'Use energy-efficient appliances and LED bulbs',
      'Support renewable energy sources when possible',
      'Reduce meat consumption to lower carbon footprint',
    ],
  },
  {
    icon: Droplet,
    title: 'Water Conservation',
    color: 'from-blue-400 to-cyan-500',
    tips: [
      'Fix leaky faucets to save up to 50 liters daily',
      'Take shorter showers (5 minutes saves 30+ liters)',
      'Collect rainwater for garden watering',
      'Run dishwashers and washing machines with full loads',
    ],
  },
  {
    icon: Recycle,
    title: 'Waste Reduction',
    color: 'from-green-400 to-emerald-500',
    tips: [
      'Always separate recyclables from general waste',
      'Compost organic waste to enrich soil',
      'Use reusable bags, bottles, and containers',
      'Buy products with minimal packaging',
    ],
  },
  {
    icon: TreePine,
    title: 'Biodiversity',
    color: 'from-emerald-400 to-teal-500',
    tips: [
      'Plant native species to support local ecosystems',
      'Create wildlife-friendly spaces in your garden',
      'Avoid using pesticides that harm pollinators',
      'Support conservation organizations',
    ],
  },
  {
    icon: Leaf,
    title: 'Sustainable Living',
    color: 'from-teal-400 to-green-500',
    tips: [
      'Choose sustainable and locally-sourced products',
      'Walk, bike, or use public transport when possible',
      'Support eco-friendly businesses',
      'Educate others about environmental issues',
    ],
  },
  {
    icon: Lightbulb,
    title: 'Energy Saving',
    color: 'from-yellow-400 to-orange-500',
    tips: [
      'Unplug electronics when not in use',
      'Use natural light during the day',
      'Insulate your home properly to reduce heating/cooling',
      'Switch to renewable energy providers if available',
    ],
  },
];

export function LearnScreen({ onBack }: LearnScreenProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-blue-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" size="icon" onClick={onBack} className="rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-emerald-700 dark:text-emerald-400">Learn & Act</h1>
            <p className="text-sm text-muted-foreground">Practical tips for a sustainable future</p>
          </div>
        </div>

        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-6 mb-8 bg-gradient-to-r from-emerald-500 to-teal-500 border-0 text-white">
            <h2 className="text-white mb-3">Every Action Counts! 🌍</h2>
            <p className="text-white/90">
              Small changes in our daily habits can create massive positive impacts on our environment. 
              Start with one action today, and gradually incorporate more eco-friendly practices into your life.
            </p>
          </Card>
        </motion.div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${topic.color} flex items-center justify-center`}>
                    <topic.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3>{topic.title}</h3>
                </div>
                <ul className="space-y-3">
                  {topic.tips.map((tip, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 + i * 0.05 }}
                      className="flex items-start gap-2 text-sm"
                    >
                      <span className="text-emerald-500 mt-0.5">✓</span>
                      <span className="text-muted-foreground">{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-8"
        >
          <Card className="p-6 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-900">
            <h3 className="text-blue-700 dark:text-blue-400 mb-3">Ready to Test Your Knowledge?</h3>
            <p className="text-sm text-blue-600 dark:text-blue-300 mb-4">
              Now that you've learned these important tips, why not take a quiz to see how much you remember? 
              Knowledge is the first step toward positive change!
            </p>
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white"
            >
              Take a Quiz
            </Button>
          </Card>
        </motion.div>

        {/* Mascot */}
        <motion.div
          className="text-center mt-8"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-6xl">🌳</p>
          <p className="text-sm text-muted-foreground mt-2">Keep learning, Earth Guardian!</p>
        </motion.div>
      </div>
    </div>
  );
}
