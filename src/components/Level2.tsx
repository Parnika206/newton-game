import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Scale, Zap } from 'lucide-react';

interface Level2Props {
  onComplete: (knowledge: any) => void;
}

const Level2: React.FC<Level2Props> = ({ onComplete }) => {
  const [lightForce, setLightForce] = useState(0);
  const [heavyForce, setHeavyForce] = useState(0);
  const [lightPosition, setLightPosition] = useState(0);
  const [heavyPosition, setHeavyPosition] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [winner, setWinner] = useState<'light' | 'heavy' | null>(null);

  useEffect(() => {
    // Light cart moves faster with less force (F = ma, smaller mass)
    if (lightForce > 0) {
      setLightPosition(prev => Math.min(prev + lightForce * 2, 300));
    }
    
    // Heavy cart needs more force to move same distance (F = ma, larger mass)
    if (heavyForce > 0) {
      setHeavyPosition(prev => Math.min(prev + heavyForce * 0.8, 300));
    }

    // Check for completion
    if ((lightPosition >= 300 || heavyPosition >= 300) && !completed) {
      setCompleted(true);
      setWinner(lightPosition >= heavyPosition ? 'light' : 'heavy');
      setTimeout(() => {
        onComplete({
          title: "Newton's 2nd Law: F = m × a",
          explanation: "The same force applied to different masses creates different accelerations. Heavier objects need more force to move at the same speed!",
          funFact: "This is why it's harder to push a full shopping cart than an empty one!"
        });
      }, 1000);
    }
  }, [lightForce, heavyForce, lightPosition, heavyPosition, completed, onComplete]);

  const applyForce = (cart: 'light' | 'heavy', force: number) => {
    if (cart === 'light') {
      setLightForce(force);
    } else {
      setHeavyForce(force);
    }
    
    // Reset force after short time
    setTimeout(() => {
      if (cart === 'light') setLightForce(0);
      else setHeavyForce(0);
    }, 200);
  };

  return (
    <div className="p-8 flex flex-col items-center">
      {/* Instructions */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-purple-500/20 border border-purple-400/30 rounded-lg p-4 mb-8 max-w-2xl text-center"
      >
        <Scale className="w-8 h-8 text-purple-400 mx-auto mb-2" />
        <p className="text-white font-medium">
          Apply different forces to race the carts! The heavy cart needs MORE force to move the same distance.
        </p>
      </motion.div>

      {/* Light Cart Track */}
      <div className="w-full max-w-4xl mb-6">
        <div className="flex items-center mb-2">
          <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            Light Cart (1kg) 🪶
          </div>
        </div>
        <div className="relative h-20 bg-gray-700 rounded-lg border-2 border-blue-400">
          <div className="absolute right-4 top-0 bottom-0 w-2 bg-gradient-to-b from-red-500 to-yellow-500 rounded" />
          
          <motion.div
            className="absolute top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-400 to-cyan-500 w-12 h-8 rounded-lg shadow-lg flex items-center justify-center text-lg"
            style={{ left: `${10 + (lightPosition / 300) * 70}%` }}
            animate={winner === 'light' ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.3, repeat: winner === 'light' ? 5 : 0 }}
          >
            🏎️
          </motion.div>

          {lightForce > 0 && (
            <motion.div
              className="absolute top-1/2 transform -translate-y-1/2 text-red-500 font-bold text-sm"
              style={{ left: `${5 + (lightPosition / 300) * 70}%` }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              F={lightForce}N
            </motion.div>
          )}
        </div>
      </div>

      {/* Heavy Cart Track */}
      <div className="w-full max-w-4xl mb-8">
        <div className="flex items-center mb-2">
          <div className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
            Heavy Cart (5kg) 🪨
          </div>
        </div>
        <div className="relative h-20 bg-gray-700 rounded-lg border-2 border-orange-400">
          <div className="absolute right-4 top-0 bottom-0 w-2 bg-gradient-to-b from-red-500 to-yellow-500 rounded" />
          
          <motion.div
            className="absolute top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-orange-400 to-red-500 w-16 h-10 rounded-lg shadow-lg flex items-center justify-center text-lg"
            style={{ left: `${10 + (heavyPosition / 300) * 68}%` }}
            animate={winner === 'heavy' ? { scale: [1, 1.3, 1] } : {}}
            transition={{ duration: 0.3, repeat: winner === 'heavy' ? 5 : 0 }}
          >
            🚛
          </motion.div>

          {heavyForce > 0 && (
            <motion.div
              className="absolute top-1/2 transform -translate-y-1/2 text-red-500 font-bold text-sm"
              style={{ left: `${5 + (heavyPosition / 300) * 68}%` }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              F={heavyForce}N
            </motion.div>
          )}
        </div>
      </div>

      {/* Force Buttons */}
      <div className="flex gap-8">
        <div className="text-center">
          <p className="text-blue-400 font-bold mb-4">Light Cart Forces</p>
          <div className="flex gap-2">
            {[1, 3, 5].map((force) => (
              <motion.button
                key={`light-${force}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => applyForce('light', force)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-bold"
                disabled={completed}
              >
                {force}N
              </motion.button>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className="text-orange-400 font-bold mb-4">Heavy Cart Forces</p>
          <div className="flex gap-2">
            {[1, 3, 5].map((force) => (
              <motion.button
                key={`heavy-${force}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => applyForce('heavy', force)}
                className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-bold"
                disabled={completed}
              >
                {force}N
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Winner Announcement */}
      {completed && (
        <motion.div
          initial={{ scale: 0, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          className="mt-8 text-center"
        >
          <div className="text-4xl mb-4">
            {winner === 'light' ? '🏆 Light Cart Wins!' : '🏆 Heavy Cart Wins!'}
          </div>
          <p className="text-white text-lg">
            {winner === 'light' 
              ? "The light cart moved faster with less force!" 
              : "The heavy cart needed more force but still won!"}
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default Level2;