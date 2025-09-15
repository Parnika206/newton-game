import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Hand, ArrowRight } from 'lucide-react';

interface Level1Props {
  onComplete: (knowledge: any) => void;
}

const Level1: React.FC<Level1Props> = ({ onComplete }) => {
  const [isPressed, setIsPressed] = useState(false);
  const [cartPosition, setCartPosition] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (cartPosition >= 300 && !completed) {
      setCompleted(true);
      // Celebration delay
      setTimeout(() => {
        onComplete({
          title: "Force as Push & Pull",
          explanation: "A force is a push or pull that can make objects move, stop, or change direction. Without force, objects stay at rest!",
          funFact: "The word 'force' comes from the Latin word 'fortis', meaning strong!"
        });
      }, 1000);
    }
  }, [cartPosition, completed, onComplete]);

  const handleMouseDown = () => {
    setIsPressed(true);
  };

  const handleMouseUp = () => {
    setIsPressed(false);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPressed && cartPosition < 300) {
      interval = setInterval(() => {
        setCartPosition(prev => Math.min(prev + 3, 300));
      }, 16);
    }
    return () => clearInterval(interval);
  }, [isPressed, cartPosition]);

  return (
    <div className="p-8 flex flex-col items-center">
      {/* Instructions */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-4 mb-8 max-w-md text-center"
      >
        <Hand className="w-8 h-8 text-blue-400 mx-auto mb-2" />
        <p className="text-white font-medium">
          Hold down the button to PUSH the cart to the finish line!
        </p>
      </motion.div>

      {/* Race Track */}
      <div className="relative w-full max-w-4xl h-40 bg-gray-700 rounded-lg border-4 border-yellow-400 mb-8">
        {/* Track markings */}
        <div className="absolute top-4 left-4 right-4 h-1 bg-white/20 rounded" />
        <div className="absolute bottom-4 left-4 right-4 h-1 bg-white/20 rounded" />
        
        {/* Finish line */}
        <div className="absolute right-4 top-0 bottom-0 w-2 bg-gradient-to-b from-red-500 to-yellow-500 rounded" />
        <div className="absolute right-8 top-2 text-xs text-white font-bold">FINISH</div>

        {/* Cart */}
        <motion.div
          className="absolute top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-yellow-400 to-orange-500 w-16 h-12 rounded-lg shadow-lg flex items-center justify-center"
          style={{ left: `${20 + (cartPosition / 300) * 60}%` }}
          animate={completed ? { scale: [1, 1.2, 1] } : {}}
          transition={{ duration: 0.5, repeat: completed ? 3 : 0 }}
        >
          🏎️
        </motion.div>

        {/* Speed lines when moving */}
        {isPressed && (
          <motion.div
            className="absolute top-1/2 transform -translate-y-1/2"
            style={{ left: `${15 + (cartPosition / 300) * 60}%` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-8 h-1 bg-cyan-400"
                style={{ top: `${i * 6 - 6}px` }}
                animate={{ x: [-20, 0], opacity: [0, 1, 0] }}
                transition={{ duration: 0.3, delay: i * 0.1, repeat: Infinity }}
              />
            ))}
          </motion.div>
        )}

        {/* Force arrow */}
        {isPressed && (
          <motion.div
            className="absolute top-1/2 transform -translate-y-1/2 flex items-center text-red-500"
            style={{ left: `${10 + (cartPosition / 300) * 60}%` }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            <ArrowRight className="w-8 h-8" />
            <span className="text-sm font-bold ml-1">FORCE</span>
          </motion.div>
        )}
      </div>

      {/* Push Button */}
      <motion.button
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        whilePressed={{ scale: 0.9 }}
        className={`${
          isPressed 
            ? 'bg-gradient-to-br from-green-400 to-green-600 shadow-green-400/50' 
            : 'bg-gradient-to-br from-blue-400 to-blue-600 shadow-blue-400/50'
        } text-white text-2xl font-bold py-6 px-12 rounded-full shadow-xl transition-all select-none`}
        style={{ userSelect: 'none' }}
      >
        {isPressed ? 'PUSHING! 💪' : 'HOLD TO PUSH'}
      </motion.button>

      {/* Completion celebration */}
      {completed && (
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        >
          <div className="text-6xl">🎉</div>
          {/* Confetti */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-yellow-400 rounded"
              initial={{ scale: 0, x: 0, y: 0 }}
              animate={{
                scale: [0, 1, 0],
                x: (Math.random() - 0.5) * 200,
                y: (Math.random() - 0.5) * 200,
              }}
              transition={{ duration: 1, delay: i * 0.05 }}
            />
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Level1;