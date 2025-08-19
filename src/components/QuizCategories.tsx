import React from 'react';
import { motion } from 'framer-motion';
import AnimatedCard from './AnimatedCard';
import { QuizCategory } from '../data/quizData';

interface QuizCategoriesProps {
  categories: QuizCategory[];
}

const QuizCategories: React.FC<QuizCategoriesProps> = ({ categories }) => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Catégories de quiz
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explorez notre large sélection de catégories pour tester vos connaissances dans tous les domaines qui vous passionnent.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <AnimatedCard
              key={category.id}
              icon={category.icon}
              title={category.name}
              description={`${category.description} • ${category.questionCount} questions`}
              color={category.color}
              delay={0.1 * index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default QuizCategories;
