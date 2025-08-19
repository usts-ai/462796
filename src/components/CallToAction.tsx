import React from 'react';
import { motion } from 'framer-motion';

const CallToAction: React.FC = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF] to-[#40E0D0] opacity-90 z-0"></div>
      <motion.div 
        className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full opacity-10"
        style={{ filter: 'blur(80px)' }}
        animate={{ 
          x: [50, 0, 50],
          y: [0, 50, 0],
        }}
        transition={{ 
          repeat: Infinity,
          duration: 10,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full opacity-10"
        style={{ filter: 'blur(100px)' }}
        animate={{ 
          x: [0, 50, 0],
          y: [0, -50, 0],
        }}
        transition={{ 
          repeat: Infinity,
          duration: 15,
          ease: "easeInOut"
        }}
      />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-xl border border-white/20">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <motion.div 
              className="mb-8 lg:mb-0 lg:mr-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Prêt à relever le défi ?
              </h2>
              <p className="text-white/90 text-lg max-w-lg">
                Rejoignez notre communauté de joueurs passionnés et mettez vos connaissances à l'épreuve dans des quiz captivants et interactifs.
              </p>
            </motion.div>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <motion.button
                className="bg-white hover:bg-gray-100 text-[#007BFF] font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Commencer à jouer
              </motion.button>
              <motion.button
                className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-bold py-3 px-8 rounded-full shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
