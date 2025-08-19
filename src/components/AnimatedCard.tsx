import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedCardProps {
  icon: string;
  title: string;
  description: string;
  color: string;
  delay?: number;
  onClick?: () => void;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({ 
  icon, 
  title, 
  description, 
  color, 
  delay = 0,
  onClick 
}) => {
  return (
    <motion.div
      className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl cursor-pointer transition-all"
      style={{
        background: `linear-gradient(135deg, ${color}88, ${color})`,
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.03,
        boxShadow: `0 20px 25px -5px ${color}44, 0 10px 10px -5px ${color}33`
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
    >
      <div className="absolute top-0 right-0 w-24 h-24 opacity-10 rounded-full bg-white -translate-y-12 translate-x-12" />
      <div className="absolute bottom-0 left-0 w-32 h-32 opacity-10 rounded-full bg-white translate-y-16 -translate-x-16" />
      
      <div className="p-6 text-white relative z-10">
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="font-bold text-xl mb-2">{title}</h3>
        <p className="text-gray-100 text-sm">{description}</p>
      </div>
    </motion.div>
  );
};

export default AnimatedCard;
