import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, ArrowRight, Trophy } from 'lucide-react';

interface KnowledgeBoxProps {
  data: {
    title: string;
    explanation: string;
    funFact: string;
  };
  onNext: () => void;
  isLastLevel: boolean;
}

const KnowledgeBox: React.FC<KnowledgeBoxProps> = ({ data, onNext, isLastLevel }) => {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
    >
      <motion.div
        initial={{ y: 50 }}
        animate={{ y: 0 }}
        className="bg-gradient-to-br from-blue-900 to-purple-900 border border-blue-400/30 rounded-2xl p-8 max-w-2xl w-full"
      >
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-yellow-400 p-3 rounded-full">
            <BookOpen className="w-8 h-8 text-blue-900" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{data.title}</h2>
            <div className="text-yellow-400">New Knowledge Unlocked! ⭐</div>
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6">
          <div className="bg-white/10 p-4 rounded-lg">
            <h3 className="text-lg font-bold text-blue-300 mb-2">What You Learned:</h3>
            <p className="text-white leading-relaxed">{data.explanation}</p>
          </div>

          <div className="bg-yellow-400/10 border border-yellow-400/30 p-4 rounded-lg">
            <h3 className="text-lg font-bold text-yellow-300 mb-2">Fun Fact! 🤔</h3>
            <p className="text-white leading-relaxed">{data.funFact}</p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center mt-8">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className={`${
              isLastLevel 
                ? 'bg-gradient-to-r from-yellow-400 to-orange-500' 
                : 'bg-gradient-to-r from-green-400 to-blue-500'
            } text-white text-xl font-bold py-4 px-8 rounded-full flex items-center gap-3 shadow-xl`}
          >
            {isLastLevel ? (
              <>
                <Trophy className="w-6 h-6" />
                Complete Game!
              </>
            ) : (
              <>
                Next Level
                <ArrowRight className="w-6 h-6" />
              </>
            )}
          </motion.button>
        </div>

        {/* Progress indicator */}
        <div className="mt-6 text-center text-blue-300 text-sm">
          {isLastLevel ? 'Congratulations! 🎉' : 'Ready for the next challenge?'}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default KnowledgeBox;