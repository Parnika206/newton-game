import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, ArrowLeft, ArrowRight } from 'lucide-react';

interface Level3Props {
  onComplete: (knowledge: any) => void;
}

const Level3: React.FC<Level3Props> = ({ onComplete }) => {
  const [leftForce, setLeftForce] = useState(0);
  const [rightForce, setRightForce] = useState(0);
  const [cartPosition, setCartPosition] = useState(150); // Center position
  const [completed, setCompleted] = useState(false);
  const [scenario, setScenario] = useState(0);

  const scenarios = [
    { left: 0, right: 0, description: "No forces applied - cart stays still" },
    { left: 3, right: 3, description: "Equal forces - balanced, cart stays still" },
    { left: 5, right: 2, description: "Unbalanced forces - cart moves left" },
    { left: 2, right: 4, description: "Unbalanced forces - cart moves right" }
  ];

  useEffect(() => {
    const netForce = rightForce - leftForce;
    if (netForce !== 0) {
      const interval = setInterval(() => {
        setCartPosition(prev => {
          const newPos = prev + netForce;
          return Math.max(0, Math.min(300, newPos));
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [leftForce, rightForce]);

  useEffect(() => {
    if (scenario >= scenarios.length && !completed) {
      setCompleted(true);
      setTimeout(() => {
        onComplete({
          title: "Balanced vs Unbalanced Forces",
          explanation: "When forces are equal (balanced), objects don't move. When forces are unequal (unbalanced), objects move in the direction of the stronger force!",
          funFact: "This is why tug-of-war works! The team that pulls harder creates an unbalanced force and wins!"
        });
      }, 1000);
    }
  }, [scenario, completed, onComplete]);

  const runScenario = (index: number) => {
    const { left, right } = scenarios[index];
    setLeftForce(left);
    setRightForce(right);
    setCartPosition(150); // Reset to center
    
    setTimeout(() => {
      setScenario(prev => prev + 1);
      setLeftForce(0);
      setRightForce(0);
    }, 3000);
  };

  return (
    <div className="p-8 flex flex-col items-center">
      {/* Instructions */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-green-500/20 border border-green-400/30 rounded-lg p-4 mb-8 max-w-2xl text-center"
      >
        <Users className="w-8 h-8 text-green-400 mx-auto mb-2" />
        <p className="text-white font-medium">
          Watch how balanced and unbalanced forces affect the cart's movement!
        </p>
      </motion.div>

      {/* Force Display */}
      <div className="mb-8 bg-gray-800 p-4 rounded-lg">
        <div className="text-center text-white mb-4">
          <span className="text-xl font-bold">Net Force: </span>
          <span className={`text-xl font-bold ${
            rightForce - leftForce > 0 ? 'text-blue-400' : 
            rightForce - leftForce < 0 ? 'text-red-400' : 
            'text-gray-400'
          }`}>
            {Math.abs(rightForce - leftForce)}N {
              rightForce - leftForce > 0 ? '→' : 
              rightForce - leftForce < 0 ? '←' : 
              '(Balanced)'
            }
          </span>
        </div>
      </div>

      {/* Track with Tug of War */}
      <div className="relative w-full max-w-4xl h-32 bg-gray-700 rounded-lg border-4 border-green-400 mb-8">
        {/* Center line */}
        <div className="absolute top-0 bottom-0 left-1/2 w-1 bg-yellow-400" />
        
        {/* Left Character */}
        <motion.div
          className="absolute top-1/2 transform -translate-y-1/2 left-4 text-4xl"
          animate={leftForce > 0 ? { x: [0, -10, 0] } : {}}
          transition={{ duration: 0.5, repeat: leftForce > 0 ? Infinity : 0 }}
        >
          🤵
        </motion.div>

        {/* Right Character */}
        <motion.div
          className="absolute top-1/2 transform -translate-y-1/2 right-4 text-4xl"
          animate={rightForce > 0 ? { x: [0, 10, 0] } : {}}
          transition={{ duration: 0.5, repeat: rightForce > 0 ? Infinity : 0 }}
        >
          👩‍💼
        </motion.div>

        {/* Cart */}
        <motion.div
          className="absolute top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-purple-400 to-pink-500 w-16 h-12 rounded-lg shadow-lg flex items-center justify-center"
          style={{ left: `${(cartPosition / 300) * 80 + 10}%` }}
          animate={completed ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.5, repeat: completed ? 3 : 0 }}
        >
          🛒
        </motion.div>

        {/* Force Arrows */}
        {leftForce > 0 && (
          <motion.div
            className="absolute top-1/4 left-16 text-red-500 flex items-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <ArrowLeft className="w-6 h-6" />
            <span className="text-sm font-bold ml-1">{leftForce}N</span>
          </motion.div>
        )}

        {rightForce > 0 && (
          <motion.div
            className="absolute top-1/4 right-16 text-blue-500 flex items-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <span className="text-sm font-bold mr-1">{rightForce}N</span>
            <ArrowRight className="w-6 h-6" />
          </motion.div>
        )}
      </div>

      {/* Scenario Buttons */}
      {scenario < scenarios.length && (
        <div className="grid grid-cols-2 gap-4 mb-8">
          {scenarios.map((s, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => runScenario(index)}
              disabled={index !== scenario}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                index === scenario
                  ? 'bg-green-500/20 border-green-400 text-white'
                  : index < scenario
                  ? 'bg-gray-600 border-gray-500 text-gray-300'
                  : 'bg-gray-800 border-gray-600 text-gray-400'
              }`}
            >
              <div className="font-bold mb-2">Scenario {index + 1}</div>
              <div className="text-sm">{s.description}</div>
              <div className="text-xs mt-2">Left: {s.left}N | Right: {s.right}N</div>
            </motion.button>
          ))}
        </div>
      )}

      {/* Current scenario description */}
      {scenario < scenarios.length && (
        <motion.div
          key={scenario}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center text-white text-lg mb-4"
        >
          <strong>Current Test:</strong> {scenarios[scenario]?.description}
        </motion.div>
      )}

      {/* Completion Message */}
      {completed && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🎯</div>
          <div className="text-2xl text-white font-bold">All Scenarios Complete!</div>
          <p className="text-green-400">You've mastered balanced vs unbalanced forces!</p>
        </motion.div>
      )}
    </div>
  );
};

export default Level3;