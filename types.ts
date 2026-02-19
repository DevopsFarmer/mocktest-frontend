
export interface StatData {
  id: string;
  label: string;
  value: string;
  delta: string;
  isPositive: boolean;
  icon: 'clipboard-list' | 'bar-chart' | 'clock' | 'star' | 'users' | 'dollar' | 'layers';
}

export interface RecommendedTest {
  id: string;
  title: string;
  category: string;
  questions: number;
  duration: number;
  rating: number;
  reviews: string;
  price?: string;
  isOwned?: boolean;
  image: string;
}

export interface LearningProgress {
  id: string;
  title: string;
  category: string;
  description: string;
  progress: number;
  questionsRemaining: number;
  lastActive: string;
  image: string;
}

export interface TestItem {
  id: string;
  title: string;
  category: string;
  rating: number;
  duration: number;
  questions: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Expert';
  price?: string;
  isFree?: boolean;
  isFeatured?: boolean;
  image: string;
  colorScheme?: string;
  createdAt: number;
  status?: 'Active' | 'Draft' | 'Archived';
  enrolledCount?: number;
  updatedAt?: string;
}

export interface HistoryItem {
  id: string;
  testTitle: string;
  category: string;
  date: string;
  score: number;
  totalQuestions: number;
  timeSpent: string;
  status: 'Completed' | 'In Progress' | 'Failed';
}

export interface EnrolledTest {
  id: string;
  title: string;
  category: string;
  progress: number;
  lastAccessed: string;
  image: string;
  status: 'Active' | 'Completed' | 'Wishlist';
  score?: number;
  totalQuestions?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
  testCount: number;
  isActive?: boolean;
}

export interface PayoutAccount {
  id: string;
  type: 'bank' | 'upi' | 'paypal';
  providerName: string; // e.g. "HDFC Bank", "PhonePe", "Business PayPal"
  accountHolder: string;
  identifier: string; // Account No, UPI ID, or Email
  extraInfo?: string; // IFSC, SWIFT, etc.
  isPrimary: boolean;
  status: 'verified' | 'pending';
}

export interface UserProfile {
  name: string;
  email: string;
  role: 'student' | 'admin';
  mobile: string;
  address: string;
  city: string;
  country: string;
  zipCode: string;
  avatar: string;
  memberSince: string;
  gender: string;
  dob: string;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning';
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
}

export type QuestionStatus = 'answered' | 'not-visited' | 'flagged' | 'skipped';

export type AdminTab = 'Dashboard' | 'Category Management' | 'Payout Settings' | 'User Management' | 'Revenue Reports' | 'Settings';
