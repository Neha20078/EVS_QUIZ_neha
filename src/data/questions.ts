import { Question, Category } from '../types/quiz';

export const questionBank: Record<Category, Question[]> = {
  'Pollution': [
    {
      id: 'pol1',
      category: 'Pollution',
      question: 'What is the primary greenhouse gas responsible for global warming?',
      options: ['Oxygen', 'Carbon Dioxide', 'Nitrogen', 'Hydrogen'],
      correctAnswer: 1,
      fact: 'CO2 levels have increased by 50% since the industrial revolution. Small actions like using public transport can help reduce emissions!',
      difficulty: 'easy'
    },
    {
      id: 'pol2',
      category: 'Pollution',
      question: 'How long does it take for a plastic bottle to decompose in the ocean?',
      options: ['10 years', '50 years', '100 years', '450 years'],
      correctAnswer: 3,
      fact: 'Plastic bottles can take up to 450 years to decompose! Always recycle or use reusable bottles.',
      difficulty: 'medium'
    },
    {
      id: 'pol3',
      category: 'Pollution',
      question: 'Which pollutant is primarily responsible for acid rain?',
      options: ['Carbon Dioxide', 'Sulfur Dioxide', 'Methane', 'Oxygen'],
      correctAnswer: 1,
      fact: 'Sulfur dioxide from burning fossil fuels causes acid rain, which harms forests and aquatic life.',
      difficulty: 'medium'
    },
    {
      id: 'pol4',
      category: 'Pollution',
      question: 'What percentage of ocean plastic comes from land-based sources?',
      options: ['40%', '60%', '80%', '95%'],
      correctAnswer: 2,
      fact: 'About 80% of ocean plastic comes from land! Proper waste disposal can make a huge difference.',
      difficulty: 'hard'
    },
    {
      id: 'pol5',
      category: 'Pollution',
      question: 'Which type of pollution affects the most people worldwide?',
      options: ['Water Pollution', 'Air Pollution', 'Noise Pollution', 'Soil Pollution'],
      correctAnswer: 1,
      fact: 'Air pollution causes 7 million premature deaths annually. Planting trees helps purify the air!',
      difficulty: 'easy'
    }
  ],
  'Conservation': [
    {
      id: 'con1',
      category: 'Conservation',
      question: 'What percentage of Earth\'s water is freshwater available for human use?',
      options: ['1%', '3%', '10%', '25%'],
      correctAnswer: 0,
      fact: 'Only about 1% of Earth\'s water is accessible freshwater. Conserve water by fixing leaks and taking shorter showers!',
      difficulty: 'medium'
    },
    {
      id: 'con2',
      category: 'Conservation',
      question: 'How much water can a dripping faucet waste per day?',
      options: ['1 liter', '10 liters', '50 liters', '100 liters'],
      correctAnswer: 2,
      fact: 'A dripping faucet can waste up to 50 liters daily! Fix those leaks to save water.',
      difficulty: 'medium'
    },
    {
      id: 'con3',
      category: 'Conservation',
      question: 'Which energy source is renewable?',
      options: ['Coal', 'Solar Power', 'Natural Gas', 'Petroleum'],
      correctAnswer: 1,
      fact: 'Solar power is clean, renewable, and becoming more affordable every year!',
      difficulty: 'easy'
    },
    {
      id: 'con4',
      category: 'Conservation',
      question: 'What is the most effective way to conserve energy at home?',
      options: ['Using LED bulbs', 'Proper insulation', 'Unplugging devices', 'All of the above'],
      correctAnswer: 3,
      fact: 'Combining energy-saving practices can reduce your electricity bill by 25-30%!',
      difficulty: 'easy'
    },
    {
      id: 'con5',
      category: 'Conservation',
      question: 'How many trees does it take to offset one person\'s annual carbon footprint?',
      options: ['5 trees', '15 trees', '50 trees', '100 trees'],
      correctAnswer: 2,
      fact: 'About 50 trees are needed to offset one person\'s carbon footprint. Plant trees whenever possible!',
      difficulty: 'hard'
    }
  ],
  'Climate Change': [
    {
      id: 'cc1',
      category: 'Climate Change',
      question: 'By how much has the global average temperature risen since pre-industrial times?',
      options: ['0.5°C', '1.1°C', '2.5°C', '5°C'],
      correctAnswer: 1,
      fact: 'Global temperatures have risen by about 1.1°C. We must limit warming to 1.5°C to avoid catastrophic impacts!',
      difficulty: 'medium'
    },
    {
      id: 'cc2',
      category: 'Climate Change',
      question: 'Which continent is warming the fastest?',
      options: ['Africa', 'Antarctica', 'Asia', 'Europe'],
      correctAnswer: 1,
      fact: 'Antarctica is warming about 3 times faster than the global average, causing ice sheets to melt rapidly.',
      difficulty: 'hard'
    },
    {
      id: 'cc3',
      category: 'Climate Change',
      question: 'What causes the greenhouse effect?',
      options: ['Solar flares', 'Trapped heat from gases', 'Ocean currents', 'Volcanic eruptions'],
      correctAnswer: 1,
      fact: 'Greenhouse gases trap heat in the atmosphere, warming our planet beyond natural levels.',
      difficulty: 'easy'
    },
    {
      id: 'cc4',
      category: 'Climate Change',
      question: 'Which gas has the highest global warming potential?',
      options: ['Carbon Dioxide', 'Methane', 'Nitrous Oxide', 'Sulfur Hexafluoride'],
      correctAnswer: 3,
      fact: 'SF6 has 23,500 times the warming potential of CO2! It\'s used in electrical equipment.',
      difficulty: 'hard'
    },
    {
      id: 'cc5',
      category: 'Climate Change',
      question: 'What percentage of species could face extinction due to climate change by 2050?',
      options: ['5%', '15%', '30%', '50%'],
      correctAnswer: 2,
      fact: 'Up to 30% of species face extinction risk. Protecting habitats is crucial for biodiversity!',
      difficulty: 'medium'
    }
  ],
  'Recycling': [
    {
      id: 'rec1',
      category: 'Recycling',
      question: 'How many times can aluminum be recycled?',
      options: ['Once', '5 times', '10 times', 'Infinitely'],
      correctAnswer: 3,
      fact: 'Aluminum can be recycled infinitely without losing quality! Recycling one can saves enough energy to power a TV for 3 hours.',
      difficulty: 'easy'
    },
    {
      id: 'rec2',
      category: 'Recycling',
      question: 'What percentage of plastic ever produced has been recycled?',
      options: ['9%', '25%', '50%', '75%'],
      correctAnswer: 0,
      fact: 'Only about 9% of all plastic has been recycled. Reduce, reuse, then recycle!',
      difficulty: 'medium'
    },
    {
      id: 'rec3',
      category: 'Recycling',
      question: 'Which item should NOT go in your recycling bin?',
      options: ['Glass bottles', 'Pizza boxes', 'Aluminum cans', 'Newspapers'],
      correctAnswer: 1,
      fact: 'Greasy pizza boxes contaminate recycling! Compost them instead or tear off clean parts to recycle.',
      difficulty: 'medium'
    },
    {
      id: 'rec4',
      category: 'Recycling',
      question: 'How much energy is saved by recycling one glass bottle?',
      options: ['Enough to power a light bulb for 4 hours', 'Enough to charge a phone', 'Enough to run a computer for 30 min', 'Enough to power a TV for 1 hour'],
      correctAnswer: 0,
      fact: 'Recycling glass saves energy and reduces waste in landfills. Every bottle counts!',
      difficulty: 'hard'
    },
    {
      id: 'rec5',
      category: 'Recycling',
      question: 'What does the number inside the recycling symbol on plastic mean?',
      options: ['Recycle count', 'Plastic type', 'Year made', 'Factory code'],
      correctAnswer: 1,
      fact: 'Numbers 1-7 indicate plastic resin type. Not all types are accepted everywhere - check local guidelines!',
      difficulty: 'medium'
    }
  ],
  'Sustainability': [
    {
      id: 'sus1',
      category: 'Sustainability',
      question: 'What does "sustainability" primarily mean?',
      options: ['Using less plastic', 'Meeting present needs without compromising future generations', 'Recycling more', 'Planting trees'],
      correctAnswer: 1,
      fact: 'Sustainability is about balance - using resources wisely so future generations can thrive too!',
      difficulty: 'easy'
    },
    {
      id: 'sus2',
      category: 'Sustainability',
      question: 'Which diet has the lowest carbon footprint?',
      options: ['Plant-based', 'Pescatarian', 'Chicken-based', 'Beef-based'],
      correctAnswer: 0,
      fact: 'Plant-based diets produce 50% less CO2 than meat-heavy diets. Even small changes help!',
      difficulty: 'easy'
    },
    {
      id: 'sus3',
      category: 'Sustainability',
      question: 'How much food is wasted globally each year?',
      options: ['One-eighth', 'One-quarter', 'One-third', 'One-half'],
      correctAnswer: 2,
      fact: 'About one-third of food is wasted! Plan meals, store properly, and compost scraps to reduce waste.',
      difficulty: 'medium'
    },
    {
      id: 'sus4',
      category: 'Sustainability',
      question: 'What is "fast fashion"?',
      options: ['Quick delivery clothing', 'Cheap, trendy, disposable clothing', 'Athletic wear', 'Custom-made clothing'],
      correctAnswer: 1,
      fact: 'Fast fashion creates massive waste and pollution. Choose quality over quantity and shop secondhand!',
      difficulty: 'easy'
    },
    {
      id: 'sus5',
      category: 'Sustainability',
      question: 'Which transportation mode has the lowest carbon emissions per passenger?',
      options: ['Car', 'Bus', 'Train', 'Airplane'],
      correctAnswer: 2,
      fact: 'Trains are the most eco-friendly for long distances. For short trips, walk or bike when possible!',
      difficulty: 'medium'
    }
  ],
  'Wildlife': [
    {
      id: 'wil1',
      category: 'Wildlife',
      question: 'How many species go extinct every day?',
      options: ['1-5', '10-20', '50-100', '200-300'],
      correctAnswer: 2,
      fact: 'An estimated 50-100 species go extinct daily! Protecting habitats helps preserve biodiversity.',
      difficulty: 'hard'
    },
    {
      id: 'wil2',
      category: 'Wildlife',
      question: 'Which animal is responsible for pollinating about one-third of our food crops?',
      options: ['Butterflies', 'Bees', 'Birds', 'Bats'],
      correctAnswer: 1,
      fact: 'Bees pollinate 1 in 3 bites of food we eat! Plant bee-friendly flowers to support them.',
      difficulty: 'easy'
    },
    {
      id: 'wil3',
      category: 'Wildlife',
      question: 'What percentage of the Amazon rainforest has been destroyed in the last 50 years?',
      options: ['5%', '10%', '17%', '30%'],
      correctAnswer: 2,
      fact: 'About 17% of the Amazon has been destroyed. It produces 20% of Earth\'s oxygen - we must protect it!',
      difficulty: 'medium'
    },
    {
      id: 'wil4',
      category: 'Wildlife',
      question: 'Which ocean has the largest amount of coral reefs?',
      options: ['Atlantic Ocean', 'Indian Ocean', 'Pacific Ocean', 'Arctic Ocean'],
      correctAnswer: 2,
      fact: 'The Pacific Ocean houses the Great Barrier Reef, the world\'s largest coral system. Coral reefs support 25% of marine life!',
      difficulty: 'medium'
    },
    {
      id: 'wil5',
      category: 'Wildlife',
      question: 'What is the main cause of wildlife habitat loss?',
      options: ['Climate change', 'Agriculture expansion', 'Pollution', 'Urbanization'],
      correctAnswer: 1,
      fact: 'Agricultural expansion destroys habitats. Supporting sustainable farming helps protect wildlife!',
      difficulty: 'medium'
    }
  ]
};

export function getRandomQuestions(category: Category, count: number = 5): Question[] {
  const categoryQuestions = [...questionBank[category]];
  const shuffled = categoryQuestions.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getRandomMixedQuestions(count: number = 5): Question[] {
  const allQuestions: Question[] = [];
  Object.values(questionBank).forEach(questions => {
    allQuestions.push(...questions);
  });
  const shuffled = allQuestions.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}
