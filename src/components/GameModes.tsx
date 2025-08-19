import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCard from './AnimatedCard';
import { GameMode } from '../data/quizData';

interface GameModesProps {
  modes: GameMode[];
}

const GameModes: React.FC<GameModesProps> = ({ modes }) => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Modes de jeu
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choisissez parmi nos différents modes de jeu interactifs pour défier vos amis et tester vos connaissances dans des ambiances variées.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {modes.map((mode, index) => (
            <AnimatedCard
              key={mode.id}
              icon={mode.icon}
              title={mode.name}
              description={mode.description}
              color={mode.color}
              delay={0.1 * index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GameModes;
