import React from 'react';
import { motion } from 'framer-motion';

interface Player {
  name: string;
  score: number;
  correctAnswers: number;
  totalAnswers: number;
  avatar: string;
}

interface PlayerRankingProps {
  players: Player[];
}

const PlayerRanking: React.FC<PlayerRankingProps> = ({ players }) => {
  const getProgressColor = (ratio: number) => {
    if (ratio >= 0.8) return 'bg-green-500';
    if (ratio >= 0.6) return 'bg-blue-500';
    if (ratio >= 0.4) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="bg-white rounded-xl shadow-lg overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="p-6">
        <h3 className="font-bold text-gray-700 mb-4">Classement des joueurs</h3>
      </div>
      
      <motion.div 
        className="divide-y divide-gray-100"
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {players.map((player, index) => {
          const accuracy = player.correctAnswers / player.totalAnswers;
          const progressColor = getProgressColor(accuracy);
          
          return (
            <motion.div 
              key={player.name}
              className="flex items-center p-4 hover:bg-gray-50 transition-colors"
              variants={itemVariants}
              whileHover={{ x: 5 }}
            >
              <div className="flex-shrink-0 w-8 text-center">
                <span className={`font-semibold ${index < 3 ? 'text-[#007BFF]' : 'text-gray-500'}`}>
                  {index + 1}
                </span>
              </div>
              
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-2xl mx-3">
                {player.avatar}
              </div>
              
              <div className="flex-grow">
                <h4 className="font-bold text-gray-800">{player.name}</h4>
                <div className="flex items-center">
                  <div className="w-full bg-gray-200 rounded-full h-2 mr-2">
                    <div 
                      className={`${progressColor} h-2 rounded-full`} 
                      style={{ width: `${accuracy * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-xs text-gray-500">{Math.round(accuracy * 100)}%</span>
                </div>
              </div>
              
              <div className="flex-shrink-0 font-bold text-[#007BFF]">
                {player.score.toLocaleString()} pts
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </motion.div>
  );
};

export default PlayerRanking;
