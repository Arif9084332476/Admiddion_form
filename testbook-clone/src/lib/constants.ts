import { Category, Question } from '@/types';

export const defaultCategories: Category[] = [
  { name: 'SSC', icon: '📘' },
  { name: 'Banking', icon: '🏦' },
  { name: 'Railway', icon: '🚆' },
  { name: 'Teaching', icon: '🎓' },
  { name: 'Defence', icon: '🛡️' },
  { name: 'Engineering', icon: '⚙️' }
];

export const demoQuestions: Question[] = [
  {
    question: 'Which Article of the Indian Constitution guarantees Right to Equality?',
    options: ['Article 14', 'Article 19', 'Article 32', 'Article 21'],
    correctAnswer: 0,
    category: 'SSC'
  },
  {
    question: 'What is the SI unit of force?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    correctAnswer: 2,
    category: 'SSC'
  },
  {
    question: 'Which bank regulates monetary policy in India?',
    options: ['SBI', 'RBI', 'NABARD', 'ICICI'],
    correctAnswer: 1,
    category: 'Banking'
  },
  {
    question: 'What does CRR stand for in banking?',
    options: ['Cash Reserve Ratio', 'Credit Risk Return', 'Current Revenue Ratio', 'Capital Return Reserve'],
    correctAnswer: 0,
    category: 'Banking'
  }
];
