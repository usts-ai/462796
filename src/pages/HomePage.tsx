import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Features from '../components/Features';
import GameModes from '../components/GameModes';
import QuizCategories from '../components/QuizCategories';
import Jokers from '../components/Jokers';
import StatsChart from '../components/StatsChart';
import PlayerRanking from '../components/PlayerRanking';
import CallToAction from '../components/CallToAction';

import { 
  gameModes, 
  quizCategories, 
  jokers, 
  playerStats, 
  gameStatistics, 
  categoryPerformance 
} from '../data/quizData';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero />
        
        {/* Features Section */}
        <Features />
        
        {/* Game Modes Section */}
        <GameModes modes={gameModes} />
        
        {/* Quiz Categories Section */}
        <QuizCategories categories={quizCategories} />
        
        {/* Jokers Section */}
        <Jokers jokers={jokers} />
        
        {/* Stats Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                Statistiques et Performances
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Suivez votre progression et comparez vos résultats avec ceux des autres joueurs.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <StatsChart data={gameStatistics} title="Quiz joués par mois" />
              <PlayerRanking players={playerStats} />
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <CallToAction />
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;
