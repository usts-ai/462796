import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  
  // Mock quiz stats
  const stats = [
    { value: '100K+', label: 'Joueurs' },
    { value: '50K+', label: 'Questions' },
    { value: '2K+', label: 'Quiz' },
    { value: '10+', label: 'Modes' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden bg-[#007BFF]"
    >
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-0 right-0 w-96 h-96 bg-[#40E0D0] rounded-full opacity-20"
          style={{ 
            filter: 'blur(80px)',
            x: useTransform(scrollYProgress, [0, 1], [0, 100]),
            y: useTransform(scrollYProgress, [0, 1], [0, -100]),
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-96 h-96 bg-[#9C27B0] rounded-full opacity-10"
          style={{ 
            filter: 'blur(80px)',
            x: useTransform(scrollYProgress, [0, 1], [0, -100]),
            y: useTransform(scrollYProgress, [0, 1], [0, 100]),
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full"
          style={{
            scale: useTransform(scrollYProgress, [0, 1], [1, 1.5]),
            opacity: useTransform(scrollYProgress, [0, 0.5], [0.3, 0]),
          }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full"
          style={{
            scale: useTransform(scrollYProgress, [0, 1], [1, 1.3]),
            opacity: useTransform(scrollYProgress, [0, 0.5], [0.2, 0]),
          }}
        />
      </div>

      <div className="container mx-auto px-4 z-10 relative pt-24">
        <div className="flex flex-col lg:flex-row items-center">
          <motion.div
            className="lg:w-1/2 text-white mb-12 lg:mb-0"
            style={{ y, opacity }}
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={itemVariants} className="mb-4">
              <span className="inline-block py-1 px-3 rounded-full bg-white/20 text-white text-sm font-medium mb-2">
                Nouvelle version 2.0
              </span>
            </motion.div>
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              variants={itemVariants}
            >
              Le Quiz Interactif <br/>
              <span className="text-[#40E0D0]">Live</span> Nouvelle Génération
            </motion.h1>
            <motion.p 
              className="text-xl opacity-90 mb-8 max-w-lg"
              variants={itemVariants}
            >
              Défiez vos amis en temps réel avec notre plateforme de quiz interactive. Connectez jusqu'à 8 tablettes simultanément et vivez une expérience de jeu captivante !
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.button
                className="bg-[#40E0D0] hover:bg-[#30C0B0] text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Commencer à jouer
              </motion.button>
              <motion.button
                className="bg-white/10 backdrop-blur-sm hover:bg-white/20 border border-white/30 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:shadow-xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Comment ça marche ?
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12"
              variants={itemVariants}
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <div className="text-3xl font-bold text-[#40E0D0]">{stat.value}</div>
                  <div className="text-white/80 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            style={{ opacity }}
          >
            <div className="relative">
              <motion.div
                className="bg-white rounded-2xl shadow-2xl overflow-hidden"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                  alt="Quiz interactif entre amis"
                  className="w-full h-[400px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#007BFF]/80 to-transparent opacity-60"></div>
                <div className="absolute bottom-0 left-0 p-6">
                  <span className="bg-[#40E0D0] text-white text-xs px-2 py-1 rounded-full mb-2 inline-block">LIVE</span>
                  <h3 className="text-white text-xl font-bold">Quiz en cours : Culture Générale</h3>
                  <p className="text-white/90 text-sm">8 joueurs connectés</p>
                </div>
              </motion.div>
              
              {/* Floating elements */}
              <motion.div
                className="absolute -right-5 -top-5 bg-white p-3 rounded-xl shadow-xl"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 2, 0] 
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 5,
                  ease: "easeInOut" 
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#FF5252] text-white flex items-center justify-center text-xl">
                    🎮
                  </div>
                  <div>
                    <div className="text-sm font-bold">Mode Challenge</div>
                    <div className="text-xs text-gray-500">4 joueurs</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                className="absolute -left-5 bottom-10 bg-white p-3 rounded-xl shadow-xl"
                animate={{ 
                  y: [0, 10, 0],
                  rotate: [0, -2, 0] 
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 4,
                  ease: "easeInOut" 
                }}
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#4CAF50] text-white flex items-center justify-center text-xl">
                    💡
                  </div>
                  <div>
                    <div className="text-sm font-bold">Joker Indice</div>
                    <div className="text-xs text-gray-500">Utilisé 2 fois</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ 
          y: [0, 10, 0],
        }}
        transition={{ 
          repeat: Infinity, 
          duration: 2,
          ease: "easeInOut" 
        }}
      >
        <div className="flex flex-col items-center text-white">
          <span className="text-sm opacity-80 mb-2">Découvrir plus</span>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
