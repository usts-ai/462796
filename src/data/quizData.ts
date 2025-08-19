export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  category: string;
  difficulty: 'facile' | 'moyen' | 'difficile';
}

export interface QuizCategory {
  id: number;
  name: string;
  icon: string;
  description: string;
  questionCount: number;
  color: string;
}

export interface GameMode {
  id: number;
  name: string;
  description: string;
  icon: string;
  minPlayers: number;
  maxPlayers: number;
  color: string;
}

export const gameModes: GameMode[] = [
  {
    id: 1,
    name: 'Mode Classique',
    description: 'Répondez correctement à autant de questions que possible dans un temps limité',
    icon: '🎮',
    minPlayers: 1,
    maxPlayers: 8,
    color: '#007BFF'
  },
  {
    id: 2,
    name: 'Mode Rapide',
    description: 'Soyez le plus rapide à buzzer pour répondre aux questions',
    icon: '⚡',
    minPlayers: 2,
    maxPlayers: 8,
    color: '#FF4500'
  },
  {
    id: 3,
    name: 'Mode Challenge',
    description: 'Affrontez vos amis dans une série de défis chronométrés',
    icon: '🏆',
    minPlayers: 2,
    maxPlayers: 4,
    color: '#9C27B0'
  },
  {
    id: 4,
    name: 'Mode Équipe',
    description: 'Collaborez avec votre équipe pour marquer le maximum de points',
    icon: '👥',
    minPlayers: 4,
    maxPlayers: 8,
    color: '#4CAF50'
  }
];

export const quizCategories: QuizCategory[] = [
  {
    id: 1,
    name: 'Culture Générale',
    icon: '🧠',
    description: 'Testez vos connaissances sur une variété de sujets',
    questionCount: 200,
    color: '#40E0D0'
  },
  {
    id: 2,
    name: 'Sciences',
    icon: '🔬',
    description: 'Questions sur la physique, la chimie et la biologie',
    questionCount: 150,
    color: '#007BFF'
  },
  {
    id: 3,
    name: 'Histoire',
    icon: '📜',
    description: 'Des événements de l\'antiquité à nos jours',
    questionCount: 120,
    color: '#8B4513'
  },
  {
    id: 4,
    name: 'Cinéma',
    icon: '🎬',
    description: 'Films, acteurs et réalisateurs célèbres',
    questionCount: 180,
    color: '#FF5252'
  },
  {
    id: 5,
    name: 'Sport',
    icon: '⚽',
    description: 'Questions sur différents sports du monde entier',
    questionCount: 140,
    color: '#4CAF50'
  },
  {
    id: 6,
    name: 'Musique',
    icon: '🎵',
    description: 'Artistes, chansons et genres musicaux',
    questionCount: 160,
    color: '#9C27B0'
  }
];

export const sampleQuestions: Question[] = [
  {
    id: 1,
    question: 'Quelle est la capitale de la France?',
    options: ['Londres', 'Berlin', 'Paris', 'Madrid'],
    correctAnswer: 'Paris',
    category: 'Culture Générale',
    difficulty: 'facile'
  },
  {
    id: 2,
    question: 'Qui a peint La Joconde?',
    options: ['Vincent van Gogh', 'Leonardo da Vinci', 'Pablo Picasso', 'Claude Monet'],
    correctAnswer: 'Leonardo da Vinci',
    category: 'Culture Générale',
    difficulty: 'facile'
  },
  {
    id: 3,
    question: 'Quel est le nom de la plus grande planète du système solaire?',
    options: ['Mars', 'Vénus', 'Jupiter', 'Saturne'],
    correctAnswer: 'Jupiter',
    category: 'Sciences',
    difficulty: 'moyen'
  }
];

export const playerStats = [
  { name: 'Joueur 1', score: 2500, correctAnswers: 45, totalAnswers: 50, avatar: '👨‍💼' },
  { name: 'Joueur 2', score: 2100, correctAnswers: 42, totalAnswers: 50, avatar: '👩‍🔬' },
  { name: 'Joueur 3', score: 1800, correctAnswers: 38, totalAnswers: 50, avatar: '👨‍🎤' },
  { name: 'Joueur 4', score: 1600, correctAnswers: 35, totalAnswers: 50, avatar: '👩‍🎨' },
  { name: 'Joueur 5', score: 1400, correctAnswers: 32, totalAnswers: 50, avatar: '🧑‍💻' },
  { name: 'Joueur 6', score: 1200, correctAnswers: 28, totalAnswers: 50, avatar: '👨‍🚀' },
];

export const jokers = [
  { id: 1, name: '50/50', description: 'Élimine deux mauvaises réponses', icon: '✂️', color: '#FF9800' },
  { id: 2, name: 'Double chance', description: 'Vous permet de donner deux réponses', icon: '🎯', color: '#4CAF50' },
  { id: 3, name: 'Indice', description: 'Donne un indice sur la bonne réponse', icon: '💡', color: '#2196F3' },
  { id: 4, name: 'Temps additionnel', description: 'Ajoute 30 secondes au chronomètre', icon: '⏰', color: '#9C27B0' },
];

export const gameStatistics = [
  { month: 'Jan', quizPlayed: 150 },
  { month: 'Fév', quizPlayed: 230 },
  { month: 'Mar', quizPlayed: 180 },
  { month: 'Avr', quizPlayed: 250 },
  { month: 'Mai', quizPlayed: 300 },
  { month: 'Juin', quizPlayed: 280 },
  { month: 'Juil', quizPlayed: 320 },
  { month: 'Août', quizPlayed: 310 },
  { month: 'Sept', quizPlayed: 340 },
  { month: 'Oct', quizPlayed: 380 },
  { month: 'Nov', quizPlayed: 400 },
  { month: 'Déc', quizPlayed: 420 }
];

export const categoryPerformance = [
  { category: 'Culture Générale', correctAnswers: 75 },
  { category: 'Sciences', correctAnswers: 62 },
  { category: 'Histoire', correctAnswers: 58 },
  { category: 'Cinéma', correctAnswers: 82 },
  { category: 'Sport', correctAnswers: 45 },
  { category: 'Musique', correctAnswers: 70 }
];
