import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, Star, RotateCcw, Play } from 'lucide-react';
import Level1 from './components/Level1';
import Level2 from './components/Level2';
import Level3 from './components/Level3';
import Level4 from './components/Level4';
import KnowledgeBox from './components/KnowledgeBox';

function App() {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [score, setScore] = useState(0);
  const [stars, setStars] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [showKnowledge, setShowKnowledge] = useState(false);
  const [knowledgeData, setKnowledgeData] = useState(null);

  const levels = [
    { component: Level1, title: "Push & Pull", law: "Force as Motion" },
    { component: Level2, title: "F = m × a", law: "Newton's 2nd Law" },
    { component: Level3, title: "Balanced Forces", law: "Net Force" },
    { component: Level4, title: "Action & Reaction", law: "Newton's 3rd Law" }
  ];

  const handleLevelComplete = (knowledge) => {
    setScore(prev => prev + 200);
    setStars(prev => prev + 1);
    setKnowledgeData(knowledge);
    setShowKnowledge(true);
  };

  const handleNextLevel = () => {
    setShowKnowledge(false);
    if (currentLevel < levels.length - 1) {
      setCurrentLevel(prev => prev + 1);
    }
  };

  const resetGame = () => {
    setCurrentLevel(0);
    setScore(0);
    setStars(0);
    setGameStarted(false);
    setShowKnowledge(false);
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center relative overflow-hidden">
        {/* Animated Background Stars */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-300 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/10 backdrop-blur-md p-12 rounded-3xl border border-white/20 text-center max-w-lg mx-4"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mb-8"
          >
            <Trophy className="w-24 h-24 text-yellow-400 mx-auto" />
          </motion.div>
          <h1 className="text-5xl font-bold text-white mb-4">Newton's Cart Race</h1>
          <p className="text-xl text-blue-200 mb-8">
            Learn physics by racing carts! Master Newton's Laws through fun gameplay.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setGameStarted(true)}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-xl font-bold py-4 px-8 rounded-full flex items-center gap-3 mx-auto hover:shadow-xl transition-all"
          >
            <Play className="w-6 h-6" />
            Start Racing!
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const CurrentLevelComponent = levels[currentLevel].component;

  return (
    <div className="min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Race Track Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800">
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-yellow-600/30 to-transparent" />
        {/* Track Lines */}
        <div className="absolute bottom-20 left-0 right-0 h-1 bg-white/20" />
        <div className="absolute bottom-28 left-0 right-0 h-1 bg-white/10" />
      </div>

      {/* Header */}
      <div className="relative z-10 p-6 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={resetGame}
            className="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 transition-colors"
          >
            <RotateCcw className="w-6 h-6" />
          </motion.button>
          <div className="text-white">
            <h2 className="text-2xl font-bold">Level {currentLevel + 1}: {levels[currentLevel].title}</h2>
            <p className="text-blue-300">{levels[currentLevel].law}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="bg-yellow-500/20 px-4 py-2 rounded-full border border-yellow-400/30">
            <span className="text-yellow-400 font-bold text-lg">Score: {score}</span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(4)].map((_, i) => (
              <Star
                key={i}
                className={`w-8 h-8 ${i < stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Game Level */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentLevel}
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <CurrentLevelComponent onComplete={handleLevelComplete} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Knowledge Box */}
      <AnimatePresence>
        {showKnowledge && knowledgeData && (
          <KnowledgeBox
            data={knowledgeData}
            onNext={handleNextLevel}
            isLastLevel={currentLevel === levels.length - 1}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;