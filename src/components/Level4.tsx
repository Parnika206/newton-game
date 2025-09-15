import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Zap, ArrowLeftRight } from 'lucide-react';

interface Level4Props {
  onComplete: (knowledge: any) => void;
}

const Level4: React.FC<Level4Props> = ({ onComplete }) => {
  const [cartPosition, setCartPosition] = useState(50);
  const [cartVelocity, setCartVelocity] = useState(5);
  const [showCollision, setShowCollision] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [phase, setPhase] = useState<'approaching' | 'collision' | 'bouncing'>('approaching');

  useEffect(() => {
    if (phase === 'approaching') {
      const interval = setInterval(() => {
        setCartPosition(prev => {
          if (prev >= 250) {
            setPhase('collision');
            setShowCollision(true);
            setTimeout(() => {
              setPhase('bouncing');
              setCartVelocity(-4); // Bounce back with slightly less speed
            }, 500);
            return 250;
          }
          return prev + cartVelocity;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [phase, cartVelocity]);

  useEffect(() => {
    if (phase === 'bouncing') {
      const interval = setInterval(() => {
        setCartPosition(prev => {
          if (prev <= 50) {
            setCompleted(true);
            setTimeout(() => {
              onComplete({
                title: "Newton's 3rd Law: Action & Reaction",
                explanation: "For every action, there is an equal and opposite reaction! When the cart hits the wall, the wall pushes back with equal force.",
                funFact: "This is how rockets work in space - they push gas out the back (action) and get pushed forward (reaction)!"
              });
            }, 1000);
            return 50;
          }
          return prev + cartVelocity;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [phase, cartVelocity, onComplete]);

  const resetDemo = () => {
    setCartPosition(50);
    setCartVelocity(5);
    setShowCollision(false);
    setCompleted(false);
    setPhase('approaching');
  };

  return (
    <div className="p-8 flex flex-col items-center">
      {/* Instructions */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-red-500/20 border border-red-400/30 rounded-lg p-4 mb-8 max-w-2xl text-center"
      >
        <Zap className="w-8 h-8 text-red-400 mx-auto mb-2" />
        <p className="text-white font-medium">
          Watch Newton's 3rd Law in action! When the cart hits the barrier, it bounces back with equal force.
        </p>
      </motion.div>

      {/* Track with Barrier */}
      <div className="relative w-full max-w-4xl h-40 bg-gray-700 rounded-lg border-4 border-red-400 mb-8">
        {/* Track markings */}
        <div className="absolute top-4 left-4 right-16 h-1 bg-white/20 rounded" />
        <div className="absolute bottom-4 left-4 right-16 h-1 bg-white/20 rounded" />
        
        {/* Barrier Wall */}
        <div className="absolute right-4 top-2 bottom-2 w-8 bg-gradient-to-r from-gray-600 to-gray-800 border-2 border-gray-500 rounded flex items-center justify-center">
          <div className="text-yellow-400 font-bold text-xs transform -rotate-90">WALL</div>
        </div>

        {/* Cart */}
        <motion.div
          className="absolute top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-red-400 to-pink-500 w-16 h-12 rounded-lg shadow-lg flex items-center justify-center"
          style={{ left: `${(cartPosition / 300) * 70}%` }}
          animate={showCollision ? { x: [0, 5, -5, 0] } : {}}
          transition={{ duration: 0.1, repeat: showCollision ? 3 : 0 }}
        >
          🚗
        </motion.div>

        {/* Velocity Arrow */}
        {!completed && (
          <motion.div
            className="absolute top-1/4 flex items-center text-blue-400"
            style={{ left: `${(cartPosition / 300) * 70 + (cartVelocity > 0 ? 8 : -5)}%` }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            {cartVelocity > 0 ? (
              <>
                <span className="text-xs font-bold mr-1">v={cartVelocity}m/s</span>
                <ArrowLeftRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <ArrowLeftRight className="w-4 h-4 transform rotate-180" />
                <span className="text-xs font-bold ml-1">v={Math.abs(cartVelocity)}m/s</span>
              </>
            )}
          </motion.div>
        )}

        {/* Action & Reaction Forces */}
        {showCollision && (
          <>
            <motion.div
              className="absolute top-1/2 right-20 transform -translate-y-1/2 text-red-500 text-center"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1] }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-lg font-bold">ACTION</div>
              <div className="text-xs">Cart → Wall</div>
            </motion.div>
            
            <motion.div
              className="absolute top-1/2 right-32 transform -translate-y-1/2 text-blue-500 text-center"
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1] }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-lg font-bold">REACTION</div>
              <div className="text-xs">Wall → Cart</div>
            </motion.div>
          </>
        )}

        {/* Collision Effect */}
        {showCollision && (
          <motion.div
            className="absolute top-1/2 right-16 transform -translate-y-1/2"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 2, 0] }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-4xl">💥</div>
          </motion.div>
        )}
      </div>

      {/* Phase Indicator */}
      <div className="mb-8 bg-gray-800 p-4 rounded-lg">
        <div className="text-center text-white">
          <span className="text-xl font-bold">Current Phase: </span>
          <span className={`text-xl font-bold ${
            phase === 'approaching' ? 'text-green-400' : 
            phase === 'collision' ? 'text-red-400' : 
            'text-blue-400'
          }`}>
            {phase === 'approaching' ? 'Approaching Wall' : 
             phase === 'collision' ? 'COLLISION!' : 
             'Bouncing Back'}
          </span>
        </div>
      </div>

      {/* Control Button */}
      {!showCollision && !completed && (
        <motion.div
          className="text-center"
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-white mb-4">Cart is moving toward the barrier...</p>
          <div className="text-6xl">👀</div>
        </motion.div>
      )}

      {completed && (
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mb-6"
          >
            <div className="text-6xl mb-4">🎊</div>
            <div className="text-2xl text-white font-bold mb-2">Perfect Demonstration!</div>
            <p className="text-green-400">You've seen Newton's 3rd Law in action!</p>
          </motion.div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={resetDemo}
            className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg font-bold"
          >
            Watch Again
          </motion.button>
        </div>
      )}
    </div>
  );
};

export default Level4;