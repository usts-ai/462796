import React from 'react';
import { motion } from 'framer-motion';

interface Joker {
  id: number;
  name: string;
  description: string;
  icon: string;
  color: string;
}

interface JokersProps {
  jokers: Joker[];
}

const Jokers: React.FC<JokersProps> = ({ jokers }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    show: { 
      opacity: 1, 
      scale: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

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
            Jokers et Aides
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Utilisez stratégiquement ces jokers pour vous sortir des situations difficiles et maximiser vos chances de victoire.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {jokers.map((joker) => (
            <motion.div
              key={joker.id}
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <div 
                className="h-16 flex items-center justify-center text-3xl"
                style={{ backgroundColor: joker.color }}
              >
                {joker.icon}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-gray-800 mb-1">{joker.name}</h3>
                <p className="text-gray-600 text-sm">{joker.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Jokers;
