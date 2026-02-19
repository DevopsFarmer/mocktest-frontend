
import React from 'react';
import { ClipboardList, BarChart3, Clock, Star, LayoutDashboard, FileText, Search, History, User, Settings } from 'lucide-react';
import { StatData, RecommendedTest, LearningProgress, TestItem, HistoryItem, EnrolledTest, UserProfile, AppNotification, Question } from './types';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'my-tests', label: 'My Tests', icon: <FileText size={20} /> },
  { id: 'browse', label: 'Browse Tests', icon: <Search size={20} /> },
  { id: 'history', label: 'History', icon: <History size={20} /> },
  { id: 'profile', label: 'Profile', icon: <User size={20} /> },
];

export const STATS: StatData[] = [
  { id: '1', label: 'TESTS COMPLETED', value: '12', delta: '+2', isPositive: true, icon: 'clipboard-list' },
  { id: '2', label: 'AVG SCORE', value: '84%', delta: '+5%', isPositive: true, icon: 'bar-chart' },
  { id: '3', label: 'STUDY HOURS', value: '24.5h', delta: 'this week', isPositive: true, icon: 'clock' },
];

export const CURRENT_LEARNING: LearningProgress = {
  id: 'eng-04',
  title: 'Advanced Structural Engineering Mock 04',
  category: 'ENGINEERING',
  description: 'Focusing on Seismic Load Analysis and Reinforced Concrete design standards. You\'ve completed 15 of 45 questions.',
  progress: 33,
  questionsRemaining: 30,
  lastActive: '2h ago',
  image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800&auto=format&fit=crop',
};

export const RECOMMENDATIONS: RecommendedTest[] = [
  {
    id: 'rec-1',
    title: 'Full Logical Reasoning Pack',
    category: 'APTITUDE',
    questions: 120,
    duration: 90,
    rating: 4.8,
    reviews: '1.2k',
    price: '$29.99',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'rec-2',
    title: 'Fluid Mechanics: Expert...',
    category: 'MECHANICAL',
    questions: 60,
    duration: 45,
    rating: 4.9,
    reviews: '850',
    isOwned: true,
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=400&auto=format&fit=crop',
  },
  {
    id: 'rec-3',
    title: 'Quantum Physics...',
    category: 'GENERAL SCIENCE',
    questions: 40,
    duration: 60,
    rating: 4.7,
    reviews: '2.4k',
    price: '$14.50',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=400&auto=format&fit=crop',
  },
];

export const BROWSE_TESTS: TestItem[] = [
  {
    id: 'bt-1',
    title: 'JEE Main Full Mock 1',
    category: 'ENGINEERING',
    rating: 4.8,
    duration: 180,
    questions: 90,
    difficulty: 'Expert',
    price: '$19.99',
    isFeatured: true,
    createdAt: Date.now() - 1000000,
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'bt-2',
    title: 'NEET Practice Set 2024',
    category: 'MEDICAL',
    rating: 4.9,
    duration: 200,
    questions: 200,
    difficulty: 'Intermediate',
    isFree: true,
    createdAt: Date.now() - 500000,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'bt-3',
    title: 'CAT Quantitative Aptitude',
    category: 'APTITUDE',
    rating: 4.5,
    duration: 60,
    questions: 22,
    difficulty: 'Intermediate',
    price: '$14.50',
    createdAt: Date.now() - 200000,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'bt-4',
    title: 'UPSC Prelims Paper I',
    category: 'CIVIL SERVICES',
    rating: 4.7,
    duration: 120,
    questions: 100,
    difficulty: 'Expert',
    price: '$25.00',
    createdAt: Date.now() - 800000,
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'bt-7',
    title: 'Organic Chemistry Masterclass',
    category: 'MEDICAL',
    rating: 4.7,
    duration: 90,
    questions: 45,
    difficulty: 'Intermediate',
    price: '$15.99',
    createdAt: Date.now() - 40000,
    image: 'https://images.unsplash.com/photo-1532187863486-abf51ad9f69d?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'bt-8',
    title: 'AWS Certified Solutions Architect',
    category: 'ENGINEERING',
    rating: 4.9,
    duration: 140,
    questions: 65,
    difficulty: 'Expert',
    price: '$45.00',
    createdAt: Date.now() - 30000,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'bt-10',
    title: 'Public Administration Mock',
    category: 'CIVIL SERVICES',
    rating: 4.5,
    duration: 120,
    questions: 100,
    difficulty: 'Intermediate',
    price: '$18.00',
    createdAt: Date.now() - 10000,
    image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'bt-11',
    title: 'Microbiology Fundamentals',
    category: 'MEDICAL',
    rating: 4.8,
    duration: 60,
    questions: 50,
    difficulty: 'Intermediate',
    isFree: true,
    createdAt: Date.now() - 5000,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'bt-12',
    title: 'Startup Valuation Workshop',
    category: 'APTITUDE',
    rating: 4.3,
    duration: 75,
    questions: 35,
    difficulty: 'Expert',
    price: '$29.00',
    createdAt: Date.now(),
    image: 'https://images.unsplash.com/photo-1553481199-65653c7d0af9?q=80&w=800&auto=format&fit=crop',
  },
];

export const MY_TESTS: EnrolledTest[] = [
  {
    id: 'mt-1',
    title: 'Structural Analysis Masterclass',
    category: 'ENGINEERING',
    progress: 45,
    lastAccessed: 'Yesterday',
    image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop',
    status: 'Active',
  },
  {
    id: 'mt-2',
    title: 'Advanced Thermodynamics Prep',
    category: 'MECHANICAL',
    progress: 72,
    lastAccessed: '2 days ago',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&auto=format&fit=crop',
    status: 'Active',
  },
  {
    id: 'mt-c1',
    title: 'Introductory Mechanics Final',
    category: 'PHYSICS',
    progress: 100,
    lastAccessed: '3 weeks ago',
    image: 'https://images.unsplash.com/photo-1636466484202-2e4917951834?w=800&auto=format&fit=crop',
    status: 'Completed',
    score: 92,
    totalQuestions: 100,
  },
  {
    id: 'mt-c2',
    title: 'Basic Aptitude Workshop',
    category: 'APTITUDE',
    progress: 100,
    lastAccessed: '1 month ago',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop',
    status: 'Completed',
    score: 84,
    totalQuestions: 50,
  },
  {
    id: 'mt-w1',
    title: 'Quantum Computing for Beginners',
    category: 'GENERAL SCIENCE',
    progress: 0,
    lastAccessed: 'Never',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&auto=format&fit=crop',
    status: 'Wishlist',
  },
  {
    id: 'mt-w2',
    title: 'Machine Learning Fundamentals',
    category: 'COMPUTER SCIENCE',
    progress: 0,
    lastAccessed: 'Never',
    image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&auto=format&fit=crop',
    status: 'Wishlist',
  },
  {
    id: 'mt-3',
    title: 'Biology Systems: Genetics',
    category: 'MEDICAL',
    progress: 10,
    lastAccessed: '1 week ago',
    image: 'https://images.unsplash.com/photo-1530210124550-912dc1381cb8?w=800&auto=format&fit=crop',
    status: 'Active',
  },
];

export const TEST_HISTORY: HistoryItem[] = [
  { id: 'h-1', testTitle: 'JEE Mains Practice Test 12', category: 'ENGINEERING', date: 'Oct 24, 2023', score: 88, totalQuestions: 90, timeSpent: '2h 45m', status: 'Completed' },
  { id: 'h-2', testTitle: 'General Aptitude Quick Mock', category: 'APTITUDE', date: 'Oct 20, 2023', score: 42, totalQuestions: 50, timeSpent: '45m', status: 'Completed' },
  { id: 'h-3', testTitle: 'Fluid Dynamics Phase 1', category: 'MECHANICAL', date: 'Oct 15, 2023', score: 0, totalQuestions: 60, timeSpent: '15m', status: 'In Progress' },
  { id: 'h-4', testTitle: 'Organic Chemistry Final Mock', category: 'MEDICAL', date: 'Oct 10, 2023', score: 15, totalQuestions: 100, timeSpent: '3h 00m', status: 'Failed' },
  { id: 'h-5', testTitle: 'Quantum Mechanics Mid-Term', category: 'PHYSICS', date: 'Oct 05, 2023', score: 92, totalQuestions: 100, timeSpent: '2h 10m', status: 'Completed' },
  { id: 'h-6', testTitle: 'Advanced Algebra Quiz', category: 'MATHEMATICS', date: 'Sep 28, 2023', score: 18, totalQuestions: 20, timeSpent: '25m', status: 'Completed' },
  { id: 'h-7', testTitle: 'Cell Biology Comprehensive', category: 'MEDICAL', date: 'Sep 20, 2023', score: 45, totalQuestions: 50, timeSpent: '1h 05m', status: 'Completed' },
  { id: 'h-8', testTitle: 'Civil Services Prelims Pack 1', category: 'CIVIL SERVICES', date: 'Sep 15, 2023', score: 140, totalQuestions: 200, timeSpent: '3h 00m', status: 'Completed' },
  { id: 'h-9', testTitle: 'Structural Mechanics Mock', category: 'ENGINEERING', date: 'Sep 10, 2023', score: 35, totalQuestions: 60, timeSpent: '1h 30m', status: 'Completed' },
  { id: 'h-10', testTitle: 'Data Structures Challenge', category: 'COMPUTER SCIENCE', date: 'Sep 02, 2023', score: 12, totalQuestions: 15, timeSpent: '40m', status: 'Completed' },
  { id: 'h-12', testTitle: 'AWS Solutions Architect Mock', category: 'ENGINEERING', date: 'Aug 20, 2023', score: 62, totalQuestions: 75, timeSpent: '2h 15m', status: 'Completed' },
  { id: 'h-14', testTitle: 'Machine Learning Intro', category: 'COMPUTER SCIENCE', date: 'Aug 05, 2023', score: 25, totalQuestions: 40, timeSpent: '1h 10m', status: 'Failed' },
  { id: 'h-15', testTitle: 'Thermodynamics Phase 2', category: 'MECHANICAL', date: 'Jul 28, 2023', score: 48, totalQuestions: 60, timeSpent: '1h 45m', status: 'Completed' },
  { id: 'h-16', testTitle: 'UPSC History Mock 04', category: 'CIVIL SERVICES', date: 'Jul 15, 2023', score: 110, totalQuestions: 150, timeSpent: '2h 45m', status: 'Completed' },
  { id: 'h-18', testTitle: 'Microbiology Fundamentals', category: 'MEDICAL', date: 'Jun 28, 2023', score: 38, totalQuestions: 50, timeSpent: '1h 00m', status: 'Completed' },
  { id: 'h-19', testTitle: 'Calculus III Advanced Mock', category: 'MATHEMATICS', date: 'Jun 15, 2023', score: 75, totalQuestions: 100, timeSpent: '3h 00m', status: 'Completed' },
  { id: 'h-20', testTitle: 'Physics: Electricity & Magnetism', category: 'PHYSICS', date: 'Jun 02, 2023', score: 42, totalQuestions: 50, timeSpent: '1h 20m', status: 'Completed' },
];

export const USER_PROFILE: UserProfile = {
  name: "Alex Rivera",
  email: "alex.rivera@testadmin.com",
  role: 'admin',
  mobile: "+1 (555) 123-4567",
  address: "742 Evergreen Terrace",
  city: "Springfield",
  country: "USA",
  zipCode: "62704",
  avatar: "https://picsum.photos/seed/admin77/200/200",
  memberSince: "January 2023",
  gender: "Male",
  dob: "September 14, 1998"
};

export const NOTIFICATIONS: AppNotification[] = [
  { 
    id: '1', 
    title: 'New Test Available', 
    description: 'Advanced Physics Mock Test is now available for you.', 
    time: '2 mins ago', 
    isRead: false, 
    type: 'info' 
  },
  { 
    id: '2', 
    title: 'Test Completed', 
    description: 'You successfully completed the JEE Mains Practice Test.', 
    time: '1 hour ago', 
    isRead: true, 
    type: 'success' 
  },
  { 
    id: '3', 
    title: 'Profile Updated', 
    description: 'Your personal information was successfully updated.', 
    time: '5 hours ago', 
    isRead: true, 
    type: 'info' 
  },
  { 
    id: '4', 
    title: 'Subscription Expiring', 
    description: 'Your premium subscription expires in 3 days.', 
    time: '1 day ago', 
    isRead: false, 
    type: 'warning' 
  },
];

export const MOCK_QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Which of the following hooks is used to handle side effects in a React functional component when you need to perform actions after every render or when certain values change?",
    options: ["useState", "useEffect", "useContext", "useReducer"],
    correctIndex: 1
  },
  {
    id: 2,
    text: "In React, what is the correct way to update a state variable named 'count' using the useState hook?",
    options: ["count = count + 1", "setCount(count + 1)", "updateState('count', count + 1)", "this.setState({count: count + 1})"],
    correctIndex: 1
  },
  {
    id: 3,
    text: "What does the 'virtual DOM' in React primarily aim to improve?",
    options: ["Browser storage capacity", "Network request speed", "UI rendering performance", "Javascript execution time"],
    correctIndex: 2
  },
  {
    id: 4,
    text: "Which lifecycle method is equivalent to useEffect with an empty dependency array?",
    options: ["componentDidUpdate", "componentWillUnmount", "componentDidMount", "render"],
    correctIndex: 2
  },
  {
    id: 5,
    text: "What is the purpose of 'keys' in React lists?",
    options: ["To encrypt list data", "To identify unique elements for efficient re-rendering", "To style specific list items", "To manage global state"],
    correctIndex: 1
  }
];

// Generate 45 more dummy questions for the grid
for (let i = 6; i <= 50; i++) {
  MOCK_QUESTIONS.push({
    id: i,
    text: `Advanced Web Development Question ${i}: What is the primary function of ${i % 2 === 0 ? 'Tailwind CSS' : 'Next.js'} in modern frontend development?`,
    options: ["Database Management", "UI Styling", "Server-side Rendering", "Testing Framework"],
    correctIndex: i % 2 === 0 ? 1 : 2
  });
}
