import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const footerLinks = {
    company: [
      { name: 'À propos', url: '#' },
      { name: 'Nous contacter', url: '#' },
      { name: 'Blog', url: '#' },
      { name: 'Carrières', url: '#' },
    ],
    resources: [
      { name: 'Guide du joueur', url: '#' },
      { name: 'FAQ', url: '#' },
      { name: 'Communauté', url: '#' },
      { name: 'Support technique', url: '#' },
    ],
    legal: [
      { name: 'Mentions légales', url: '#' },
      { name: 'Conditions d\'utilisation', url: '#' },
      { name: 'Politique de confidentialité', url: '#' },
      { name: 'Cookies', url: '#' },
    ],
  };
  
  const socialIcons = [
    { name: 'Facebook', icon: 'fb', url: '#' },
    { name: 'Twitter', icon: 'tw', url: '#' },
    { name: 'Instagram', icon: 'ig', url: '#' },
    { name: 'LinkedIn', icon: 'ln', url: '#' },
  ];
  
  return (
    <motion.footer 
      className="bg-gradient-to-b from-[#002D62] to-[#001F42] text-white pt-16 pb-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold">
                <span className="text-white">Quiz</span>
                <span className="text-[#40E0D0]">Live</span>
              </span>
            </div>
            <p className="text-gray-300 mb-4">
              La plateforme de quiz interactive qui réunit vos amis pour des moments de jeu inoubliables. Testez vos connaissances et défiez vos proches!
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  className="w-10 h-10 bg-[#003366] rounded-full flex items-center justify-center hover:bg-[#40E0D0] transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1 * index }}
                  viewport={{ once: true }}
                >
                  {/* Simple text representation of social icons */}
                  <span className="text-sm font-bold">{social.icon.toUpperCase()}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-4 text-[#40E0D0]">Entreprise</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <motion.li 
                  key={link.name}
                  whileHover={{ x: 5 }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1 * index + 0.2 }}
                  viewport={{ once: true }}
                >
                  <a href={link.url} className="text-gray-300 hover:text-[#40E0D0] transition-colors duration-300 flex items-center">
                    <span className="mr-2">→</span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-4 text-[#40E0D0]">Ressources</h3>
            <ul className="space-y-2">
              {footerLinks.resources.map((link, index) => (
                <motion.li 
                  key={link.name}
                  whileHover={{ x: 5 }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1 * index + 0.3 }}
                  viewport={{ once: true }}
                >
                  <a href={link.url} className="text-gray-300 hover:text-[#40E0D0] transition-colors duration-300 flex items-center">
                    <span className="mr-2">→</span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          
          {/* Legal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-semibold mb-4 text-[#40E0D0]">Légal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link, index) => (
                <motion.li 
                  key={link.name}
                  whileHover={{ x: 5 }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.1 * index + 0.4 }}
                  viewport={{ once: true }}
                >
                  <a href={link.url} className="text-gray-300 hover:text-[#40E0D0] transition-colors duration-300 flex items-center">
                    <span className="mr-2">→</span>
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
        
        {/* Divider */}
        <motion.hr
          className="my-8 border-[#003366]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        />
        
        {/* Copyright */}
        <motion.div 
          className="text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
        >
          <p>© {currentYear} QuizLive. Tous droits réservés.</p>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
