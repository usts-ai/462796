import React from 'react';
import { motion } from 'framer-motion';

const Features: React.FC = () => {
  const features = [
    {
      icon: '📱',
      title: 'Multi-appareil',
      description: 'Connectez jusqu\'à 8 tablettes simultanément pour jouer ensemble',
      color: '#007BFF',
      delay: 0.1
    },
    {
      icon: '⚡',
      title: 'Temps réel',
      description: 'Interaction instantanée entre les joueurs pour une expérience immersive',
      color: '#FF5252',
      delay: 0.2
    },
    {
      icon: '🎮',
      title: 'Modes variés',
      description: 'Différents modes de jeu pour varier les plaisirs et défis',
      color: '#9C27B0',
      delay: 0.3
    },
    {
      icon: '🏆',
      title: 'Compétition',
      description: 'Classements et statistiques pour stimuler l\'esprit de compétition',
      color: '#4CAF50',
      delay: 0.4
    },
    {
      icon: '🧠',
      title: 'Quiz diversifiés',
      description: 'Des milliers de questions dans plus de 10 catégories différentes',
      color: '#FF9800',
      delay: 0.5
    },
    {
      icon: '🔊',
      title: 'Buzzers connectés',
      description: 'Système de buzzers pour répondre rapidement aux questions',
      color: '#2196F3',
      delay: 0.6
    }
  ];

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
            Fonctionnalités principales
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez ce qui rend notre plateforme de quiz interactive unique et captivante pour tous les joueurs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              className="p-6 rounded-xl bg-white shadow-lg hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: feature.delay }}
              viewport={{ once: true }}
            >
              <div 
                className="w-16 h-16 rounded-full mb-4 flex items-center justify-center text-2xl"
                style={{ backgroundColor: `${feature.color}20`, color: feature.color }}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
