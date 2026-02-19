
import React, { useState, useMemo, useEffect } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  ChevronDown, 
  Edit2, 
  Trash2, 
  Filter,
  Users,
  DollarSign,
  Layers,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  FileText,
  BarChart3,
  Settings,
  X,
  ArrowUpRight,
  Tag,
  Grid,
  Info,
  Save,
  Search,
  AlertTriangle,
  Wallet,
  Building2,
  Smartphone,
  Globe,
  ShieldCheck,
  Check,
  ListOrdered,
  Power,
  UserPlus,
  Shield,
  Mail,
  Calendar
} from 'lucide-react';
import { BROWSE_TESTS, USER_PROFILE, MOCK_QUESTIONS } from '../constants';
import { TestItem, Category, PayoutAccount, AdminTab, Question } from '../types';

const motion = motionBase as any;

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Student' | 'Admin';
  status: 'Active' | 'Inactive' | 'Suspended';
  joinedDate: string;
  avatar: string;
}

interface AdminPageProps {
  onBack: () => void;
  onNavigate: (id: string) => void;
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
}

const INITIAL_CATEGORIES: Category[] = [
  { id: '1', name: 'Engineering', icon: 'GraduationCap', description: 'Technical mock tests for competitive engineering entrance exams.', testCount: 45, isActive: true },
  { id: '2', name: 'Medical', icon: 'HeartPulse', description: 'Healthcare and medical professional certification practice sets.', testCount: 32, isActive: true },
  { id: '3', name: 'Aptitude', icon: 'Brain', description: 'Logical reasoning and general mental ability testing modules.', testCount: 28, isActive: true },
  { id: '4', name: 'Civil Services', icon: 'Scale', description: 'UPSC and state-level administrative services preparation tests.', testCount: 15, isActive: false },
];

const INITIAL_PAYOUTS: PayoutAccount[] = [
  { id: 'p1', type: 'bank', providerName: 'Chase Business', accountHolder: 'Alex Rivera', identifier: '**** 8821', extraInfo: 'IFSC: CHAS00122', isPrimary: true, status: 'verified' },
  { id: 'p2', type: 'upi', providerName: 'PhonePe', accountHolder: 'Alex Rivera', identifier: 'alex.rivera@ybl', isPrimary: false, status: 'verified' },
];

const INITIAL_USERS: AdminUser[] = [
  { id: 'u1', name: 'Sarah Jenkins', email: 'sarah.j@example.com', role: 'Student', status: 'Active', joinedDate: 'Oct 12, 2023', avatar: 'https://i.pravatar.cc/150?u=u1' },
  { id: 'u2', name: 'Michael Chen', email: 'm.chen@example.com', role: 'Student', status: 'Active', joinedDate: 'Nov 05, 2023', avatar: 'https://i.pravatar.cc/150?u=u2' },
  { id: 'u3', name: 'Alex Rivera', email: 'alex.rivera@testadmin.com', role: 'Admin', status: 'Active', joinedDate: 'Jan 15, 2023', avatar: 'https://i.pravatar.cc/150?u=u3' },
  { id: 'u4', name: 'Emily Davis', email: 'emily.d@example.com', role: 'Student', status: 'Inactive', joinedDate: 'Sep 20, 2023', avatar: 'https://i.pravatar.cc/150?u=u4' },
  { id: 'u5', name: 'James Wilson', email: 'j.wilson@example.com', role: 'Student', status: 'Suspended', joinedDate: 'Aug 10, 2023', avatar: 'https://i.pravatar.cc/150?u=u5' },
];

const AdminPage: React.FC<AdminPageProps> = ({ onBack, onNavigate, activeTab, setActiveTab }) => {
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [testSearchQuery, setTestSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isCatModalOpen, setIsCatModalOpen] = useState(false);
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [isManageQuestionsModalOpen, setIsManageQuestionsModalOpen] = useState(false);
  const [isQuestionFormModalOpen, setIsQuestionFormModalOpen] = useState(false);
  
  // Test CRUD states
  const [editingTest, setEditingTest] = useState<TestItem | null>(null);
  const [deletingTestId, setDeletingTestId] = useState<string | null>(null);
  const [managingQuestionsTest, setManagingQuestionsTest] = useState<TestItem | null>(null);
  const [testFormData, setTestFormData] = useState({
    title: '',
    description: '',
    price: '',
    duration: '',
    category: 'ENGINEERING'
  });

  // Questions Management state
  const [currentTestQuestions, setCurrentTestQuestions] = useState<Question[]>([]);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [deletingQuestionId, setDeletingQuestionId] = useState<number | null>(null);
  const [questionFormData, setQuestionFormData] = useState({
    text: '',
    options: ['', '', '', ''],
    correctIndex: 0
  });

  // Category CRUD states
  const [categories, setCategories] = useState<Category[]>(INITIAL_CATEGORIES);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deletingCatId, setDeletingCatId] = useState<string | null>(null);
  const [catSearchQuery, setCatSearchQuery] = useState('');
  const [catFormData, setCatFormData] = useState<Omit<Category, 'id' | 'testCount'>>({
    name: '',
    icon: 'Tag',
    description: '',
    isActive: true
  });

  // Payout CRUD states
  const [payoutAccounts, setPayoutAccounts] = useState<PayoutAccount[]>(INITIAL_PAYOUTS);
  const [editingPayout, setEditingPayout] = useState<PayoutAccount | null>(null);
  const [payoutFormData, setPayoutFormData] = useState<Omit<PayoutAccount, 'id' | 'status'>>({
    type: 'bank',
    providerName: '',
    accountHolder: '',
    identifier: '',
    extraInfo: '',
    isPrimary: false
  });

  // User CRUD states
  const [users, setUsers] = useState<AdminUser[]>(INITIAL_USERS);
  const [editingUser, setEditingUser] = useState<AdminUser | null>(null);
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [userFormData, setUserFormData] = useState<Omit<AdminUser, 'id' | 'joinedDate' | 'avatar'>>({
    name: '',
    email: '',
    role: 'Student',
    status: 'Active'
  });

  // Mock Admin Data for Tests
  const [allTests, setAllTests] = useState<TestItem[]>(() => {
    return BROWSE_TESTS.map((test, i) => ({
      ...test,
      status: i % 3 === 0 ? 'Draft' : i % 5 === 0 ? 'Archived' : 'Active',
      enrolledCount: Math.floor(Math.random() * 2500) + 100,
      updatedAt: `${i + 1} ${i === 0 ? 'day' : 'days'} ago`
    }));
  });

  const filteredTests = useMemo(() => {
    return allTests.filter(test => {
      const matchesCat = categoryFilter === 'All Categories' || test.category.includes(categoryFilter.toUpperCase());
      const matchesStatus = statusFilter === 'All Status' || test.status === statusFilter;
      const matchesSearch = !testSearchQuery || test.title.toLowerCase().includes(testSearchQuery.toLowerCase());
      return matchesCat && matchesStatus && matchesSearch;
    });
  }, [allTests, categoryFilter, statusFilter, testSearchQuery]);

  const filteredCategories = useMemo(() => {
    return categories.filter(c => 
      c.name.toLowerCase().includes(catSearchQuery.toLowerCase()) || 
      c.description.toLowerCase().includes(catSearchQuery.toLowerCase())
    );
  }, [categories, catSearchQuery]);

  const filteredUsers = useMemo(() => {
    return users.filter(u => 
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) || 
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase())
    );
  }, [users, userSearchQuery]);

  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredTests.length / itemsPerPage);
  const currentTests = filteredTests.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Test CRUD Handlers
  const handleOpenTestModal = (test: TestItem | null = null) => {
    if (test) {
      setEditingTest(test);
      setTestFormData({
        title: test.title,
        description: 'Advanced mock test simulation bundle.',
        price: test.price?.replace('$', '') || '0',
        duration: test.duration.toString(),
        category: test.category
      });
    } else {
      setEditingTest(null);
      setTestFormData({
        title: '',
        description: '',
        price: '',
        duration: '',
        category: 'ENGINEERING'
      });
    }
    setIsCreateModalOpen(true);
  };

  const handleSaveTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTest) {
      setAllTests(prev => prev.map(t => t.id === editingTest.id ? { 
        ...t, 
        title: testFormData.title, 
        price: `$${testFormData.price}`, 
        duration: parseInt(testFormData.duration) || 0,
        category: testFormData.category
      } : t));
    } else {
      const newTest: TestItem = {
        id: `bt-${Date.now()}`,
        title: testFormData.title,
        category: testFormData.category,
        rating: 0,
        duration: parseInt(testFormData.duration) || 0,
        questions: 0,
        difficulty: 'Beginner',
        price: `$${testFormData.price}`,
        image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop',
        createdAt: Date.now(),
        status: 'Draft',
        enrolledCount: 0,
        updatedAt: 'Just now'
      };
      setAllTests(prev => [newTest, ...prev]);
    }
    setIsCreateModalOpen(false);
  };

  const confirmDeleteTest = () => {
    if (deletingTestId) {
      setAllTests(prev => prev.filter(t => t.id !== deletingTestId));
      setDeletingTestId(null);
    }
  };

  // Manage Questions Handlers
  const handleManageQuestions = (test: TestItem) => {
    setManagingQuestionsTest(test);
    // For demo purposes, we'll load a copy of the global MOCK_QUESTIONS
    setCurrentTestQuestions([...MOCK_QUESTIONS]);
    setIsManageQuestionsModalOpen(true);
  };

  const handleOpenQuestionForm = (question: Question | null = null) => {
    if (question) {
      setEditingQuestion(question);
      setQuestionFormData({
        text: question.text,
        options: [...question.options],
        correctIndex: question.correctIndex
      });
    } else {
      setEditingQuestion(null);
      setQuestionFormData({
        text: '',
        options: ['', '', '', ''],
        correctIndex: 0
      });
    }
    setIsQuestionFormModalOpen(true);
  };

  const handleSaveQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingQuestion) {
      setCurrentTestQuestions(prev => prev.map(q => q.id === editingQuestion.id ? { ...q, ...questionFormData } : q));
    } else {
      const newQuestion: Question = {
        id: Date.now(),
        text: questionFormData.text,
        options: [...questionFormData.options],
        correctIndex: questionFormData.correctIndex
      };
      setCurrentTestQuestions(prev => [newQuestion, ...prev]);
    }
    setIsQuestionFormModalOpen(false);
  };

  const confirmDeleteQuestion = () => {
    if (deletingQuestionId !== null) {
      setCurrentTestQuestions(prev => prev.filter(q => q.id !== deletingQuestionId));
      setDeletingQuestionId(null);
    }
  };

  // Category CRUD Handlers
  const handleOpenCatModal = (cat: Category | null = null) => {
    if (cat) {
      setEditingCategory(cat);
      setCatFormData({ name: cat.name, icon: cat.icon, description: cat.description, isActive: cat.isActive ?? true });
    } else {
      setEditingCategory(null);
      setCatFormData({ name: '', icon: 'Tag', description: '', isActive: true });
    }
    setIsCatModalOpen(true);
  };

  const handleToggleCategoryStatus = (id: string) => {
    setCategories(prev => prev.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c));
  };

  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingCategory) {
      setCategories(prev => prev.map(c => c.id === editingCategory.id ? { ...c, ...catFormData } : c));
    } else {
      const newCat: Category = {
        ...catFormData,
        id: Date.now().toString(),
        testCount: 0
      };
      setCategories(prev => [newCat, ...prev]);
    }
    setIsCatModalOpen(false);
  };

  const confirmDeleteCategory = () => {
    if (deletingCatId) {
      setCategories(prev => prev.filter(c => c.id !== deletingCatId));
      setDeletingCatId(null);
    }
  };

  // Payout CRUD Handlers
  const handleOpenPayoutModal = (payout: PayoutAccount | null = null) => {
    if (payout) {
      setEditingPayout(payout);
      setPayoutFormData({
        type: payout.type,
        providerName: payout.providerName,
        accountHolder: payout.accountHolder,
        identifier: payout.identifier,
        extraInfo: payout.extraInfo || '',
        isPrimary: payout.isPrimary
      });
    } else {
      setEditingPayout(null);
      setPayoutFormData({
        type: 'bank',
        providerName: '',
        accountHolder: '',
        identifier: '',
        extraInfo: '',
        isPrimary: false
      });
    }
    setIsPayoutModalOpen(true);
  };

  const handleSavePayout = (e: React.FormEvent) => {
    e.preventDefault();
    let updatedPayouts = [...payoutAccounts];
    if (payoutFormData.isPrimary) {
      updatedPayouts = updatedPayouts.map(p => ({ ...p, isPrimary: false }));
    }
    if (editingPayout) {
      updatedPayouts = updatedPayouts.map(p => 
        p.id === editingPayout.id ? { ...p, ...payoutFormData } : p
      );
    } else {
      updatedPayouts.push({
        ...payoutFormData,
        id: Date.now().toString(),
        status: 'pending'
      });
    }
    setPayoutAccounts(updatedPayouts);
    setIsPayoutModalOpen(false);
  };

  const handleDeletePayout = (id: string) => {
    if (window.confirm("Remove this payout account?")) {
      setPayoutAccounts(prev => prev.filter(p => p.id !== id));
    }
  };

  const togglePrimaryPayout = (id: string) => {
    setPayoutAccounts(prev => prev.map(p => ({
      ...p,
      isPrimary: p.id === id
    })));
  };

  // User CRUD Handlers
  const handleOpenUserModal = (user: AdminUser | null = null) => {
    if (user) {
      setEditingUser(user);
      setUserFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status
      });
    } else {
      setEditingUser(null);
      setUserFormData({
        name: '',
        email: '',
        role: 'Student',
        status: 'Active'
      });
    }
    setIsUserModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUser) {
      setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...userFormData } : u));
    } else {
      const newUser: AdminUser = {
        ...userFormData,
        id: `u-${Date.now()}`,
        joinedDate: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: '2-digit' }),
        avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
      };
      setUsers(prev => [newUser, ...prev]);
    }
    setIsUserModalOpen(false);
  };

  const confirmDeleteUser = () => {
    if (deletingUserId) {
      setUsers(prev => prev.filter(u => u.id !== deletingUserId));
      setDeletingUserId(null);
    }
  };

  const renderBreadcrumbs = () => (
    <div className="flex items-center gap-2 text-[11px] font-black text-gray-500 uppercase tracking-widest">
      <span className="cursor-pointer hover:text-blue-500" onClick={onBack}>Admin</span>
      <ChevronRight size={14} className="text-gray-700" />
      <span className="text-gray-200">{activeTab}</span>
    </div>
  );

  // Tabs where the header button should be visible
  const showHeaderButton = useMemo(() => {
    return !['Revenue Reports', 'Settings'].includes(activeTab);
  }, [activeTab]);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0B0E14] overflow-hidden">
      {/* Top Header */}
      <header className="h-20 border-b border-[#1E2530] flex items-center justify-between px-10 bg-[#0B0E14] z-30 flex-shrink-0">
        {renderBreadcrumbs()}
        <div className="flex-1"></div>
        <div className="flex items-center gap-6">
          {showHeaderButton && (
            <button 
              onClick={() => {
                if (activeTab === 'Category Management') handleOpenCatModal();
                else if (activeTab === 'Payout Settings') handleOpenPayoutModal();
                else if (activeTab === 'User Management') handleOpenUserModal();
                else handleOpenTestModal();
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white font-black px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              <Plus size={18} />
              {activeTab === 'Category Management' ? 'Add Category' : activeTab === 'Payout Settings' ? 'Add Payout Account' : activeTab === 'User Management' ? 'Add New User' : 'Create New Test'}
            </button>
          )}
        </div>
      </header>

      {/* Content Body */}
      <main className="flex-1 overflow-y-auto p-10 custom-scrollbar bg-[#0B0E14]">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'Dashboard' && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <KPICard label="TOTAL USERS" value="12,500" sub="active accounts" delta="+5.2%" isPositive={true} icon={<Users size={20} className="text-blue-500" />} />
                <KPICard label="TOTAL REVENUE" value="$45,200" sub="all-time earnings" delta="+12.8%" isPositive={true} icon={<DollarSign size={20} className="text-green-500" />} />
                <KPICard label="ACTIVE TESTS" value={allTests.filter(t => t.status === 'Active').length.toString()} sub="drafts in progress" delta={`${allTests.filter(t => t.status === 'Draft').length} Drafts`} isPositive={true} icon={<Layers size={20} className="text-purple-500" />} deltaColor="text-blue-500" />
              </div>

              <div className="bg-[#12161E] border border-[#1E2530] rounded-[32px] overflow-hidden shadow-2xl">
                <div className="p-8 border-b border-[#1E2530] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <h3 className="text-xl font-bold text-white">Mock Test Catalog</h3>
                  <div className="flex flex-wrap items-center gap-4">
                    <div className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                      <input 
                        type="text" 
                        value={testSearchQuery}
                        onChange={(e) => setTestSearchQuery(e.target.value)}
                        placeholder="Search tests..."
                        className="w-48 sm:w-64 bg-[#0B0E14] border border-[#1E2530] rounded-xl py-2 pl-9 pr-4 text-xs text-white focus:outline-none focus:border-blue-500"
                      />
                    </div>
                    <AdminDropdown value={categoryFilter} onChange={setCategoryFilter} options={['All Categories', 'Engineering', 'Medical', 'Aptitude', 'Cloud', 'Data Science', 'Product', 'DevOps']} />
                    <AdminDropdown value={statusFilter} onChange={setStatusFilter} options={['All Status', 'Active', 'Draft', 'Archived']} />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#0B0E14]/30 border-b border-[#1E2530]">
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Test Details</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Category</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Price</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Enrolled</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Status</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E2530]">
                      {currentTests.length > 0 ? currentTests.map((test) => (
                        <tr key={test.id} className="group hover:bg-[#1A212E]/50 transition-colors">
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-4">
                              <div className="w-10 h-10 rounded-xl overflow-hidden flex-shrink-0 border border-[#1E2530]">
                                <img src={test.image} className="w-full h-full object-cover" alt="" />
                              </div>
                              <div>
                                <div className="text-sm font-bold text-white mb-0.5 group-hover:text-blue-400 transition-colors">{test.title}</div>
                                <div className="text-[10px] font-medium text-gray-600 uppercase tracking-wide">Updated {test.updatedAt}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <span className="text-xs font-bold text-gray-400 capitalize">{test.category.toLowerCase()}</span>
                          </td>
                          <td className="px-8 py-6">
                            <span className="text-sm font-black text-white">{test.price || 'Free'}</span>
                          </td>
                          <td className="px-8 py-6">
                            <span className="text-sm font-bold text-gray-300">{test.enrolledCount?.toLocaleString()}</span>
                          </td>
                          <td className="px-8 py-6">
                            <StatusBadge status={test.status || 'Active'} />
                          </td>
                          <td className="px-8 py-6 text-right">
                            <div className="flex items-center justify-end gap-3">
                              <button 
                                onClick={() => handleManageQuestions(test)}
                                className="bg-[#0B0E14] border border-[#1E2530] text-blue-500 font-black text-[9px] uppercase tracking-widest px-3 py-2 rounded-lg hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
                              >
                                Manage Questions
                              </button>
                              <button 
                                onClick={() => handleOpenTestModal(test)}
                                className="p-2 text-gray-600 hover:text-white transition-colors"
                              >
                                <Edit2 size={16} />
                              </button>
                              <button 
                                onClick={() => setDeletingTestId(test.id)}
                                className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td colSpan={6} className="px-8 py-20 text-center text-gray-500 font-bold">No tests found matching your criteria.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="p-8 bg-[#0B0E14]/20 flex items-center justify-between border-t border-[#1E2530]">
                  <p className="text-xs font-bold text-gray-600">Showing {filteredTests.length > 0 ? (currentPage-1)*itemsPerPage + 1 : 0} to {Math.min(currentPage*itemsPerPage, filteredTests.length)} of {filteredTests.length} tests</p>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))} className="w-9 h-9 border border-[#1E2530] rounded-lg flex items-center justify-center text-gray-600 hover:text-white hover:border-gray-500 transition-all"><ChevronLeft size={18} /></button>
                    {[...Array(totalPages)].map((_, i) => (
                      <button key={i} onClick={() => setCurrentPage(i + 1)} className={`w-9 h-9 border rounded-lg font-black text-xs transition-all ${currentPage === i + 1 ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20' : 'border-[#1E2530] text-gray-500 hover:text-white hover:border-gray-500'}`}>{i + 1}</button>
                    ))}
                    <button onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))} className="w-9 h-9 border border-[#1E2530] rounded-lg flex items-center justify-center text-gray-600 hover:text-white hover:border-gray-500 transition-all"><ChevronRight size={18} /></button>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'Category Management' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                 <div>
                   <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Category Management</h2>
                 </div>
                 <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                    <input 
                      type="text" 
                      value={catSearchQuery}
                      onChange={(e) => setCatSearchQuery(e.target.value)}
                      placeholder="Search categories..."
                      className="w-full md:w-80 bg-[#12161E] border border-[#1E2530] rounded-2xl py-3 pl-12 pr-6 text-sm text-white focus:outline-none focus:border-blue-500 transition-all"
                    />
                 </div>
              </div>

              <div className="bg-[#12161E] border border-[#1E2530] rounded-[32px] overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#0B0E14]/30 border-b border-[#1E2530]">
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Section Name</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Description</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Tests Linked</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E2530]">
                      {filteredCategories.length > 0 ? (
                        filteredCategories.map((cat) => (
                          <tr key={cat.id} className="group hover:bg-[#1A212E]/50 transition-colors">
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-4">
                                <div className="w-11 h-11 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500 border border-blue-500/20">
                                  <Tag size={20} />
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-white mb-0.5 group-hover:text-blue-400 transition-colors">{cat.name}</div>
                                  <div className="text-[10px] font-medium text-gray-600 uppercase tracking-widest">UID: CAT-{cat.id.slice(-4)}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-6 max-w-xs">
                              <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{cat.description}</p>
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-black text-white">{cat.testCount}</span>
                                <span className="text-[10px] text-gray-600 uppercase font-black">Modules</span>
                              </div>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <div className="flex items-center justify-end gap-3">
                                <button 
                                  onClick={() => handleToggleCategoryStatus(cat.id)}
                                  className={`p-2.5 rounded-lg border transition-all ${
                                    cat.isActive 
                                      ? 'bg-green-500/10 border-green-500/20 text-green-500 hover:bg-green-500/20' 
                                      : 'bg-gray-500/10 border-gray-500/20 text-gray-500 hover:bg-gray-500/20'
                                  }`}
                                  title={cat.isActive ? 'Deactivate Category' : 'Activate Category'}
                                >
                                  <Power size={16} />
                                </button>
                                <button onClick={() => handleOpenCatModal(cat)} className="p-2.5 rounded-lg bg-[#0B0E14] border border-[#1E2530] text-gray-400 hover:text-white hover:border-gray-600 transition-all">
                                  <Edit2 size={16} />
                                </button>
                                <button onClick={(e) => { e.stopPropagation(); setDeletingCatId(cat.id); }} className="p-2.5 rounded-lg bg-[#0B0E14] border border-red-500/20 text-red-500/60 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/40 transition-all">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="px-8 py-20 text-center">
                             <div className="flex flex-col items-center justify-center">
                                <AlertTriangle size={48} className="text-gray-700 mb-4" />
                                <h4 className="text-lg font-bold text-white mb-1">No Categories Found</h4>
                                <p className="text-sm text-gray-500">Try searching for something else or add a new category.</p>
                             </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
                <div className="p-8 bg-[#0B0E14]/20 border-t border-[#1E2530]">
                   <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
                      <Info size={14} className="text-blue-500" />
                      Changes to categories will reflect immediately across student search filters.
                   </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'User Management' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                 <div>
                   <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">User Management</h2>
                 </div>
                 <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600" />
                    <input 
                      type="text" 
                      value={userSearchQuery}
                      onChange={(e) => setUserSearchQuery(e.target.value)}
                      placeholder="Search users by name or email..."
                      className="w-full md:w-80 bg-[#12161E] border border-[#1E2530] rounded-2xl py-3 pl-12 pr-6 text-sm text-white focus:outline-none focus:border-blue-500 transition-all"
                    />
                 </div>
              </div>

              <div className="bg-[#12161E] border border-[#1E2530] rounded-[32px] overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-[#0B0E14]/30 border-b border-[#1E2530]">
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Full Name</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Account Role</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Joined Date</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600">Status</th>
                        <th className="px-8 py-5 text-[10px] font-black uppercase tracking-widest text-gray-600 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1E2530]">
                      {filteredUsers.length > 0 ? (
                        filteredUsers.map((user) => (
                          <tr key={user.id} className="group hover:bg-[#1A212E]/50 transition-colors">
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full overflow-hidden border border-[#1E2530]">
                                  <img src={user.avatar} className="w-full h-full object-cover" alt="" />
                                </div>
                                <div>
                                  <div className="text-sm font-bold text-white mb-0.5 group-hover:text-blue-400 transition-colors">{user.name}</div>
                                  <div className="text-[10px] font-medium text-gray-600 lowercase tracking-wide">{user.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <div className="flex items-center gap-2">
                                {user.role === 'Admin' ? <Shield size={14} className="text-blue-500" /> : <Users size={14} className="text-gray-500" />}
                                <span className={`text-xs font-bold ${user.role === 'Admin' ? 'text-blue-500' : 'text-gray-400'}`}>{user.role}</span>
                              </div>
                            </td>
                            <td className="px-8 py-6">
                              <span className="text-xs font-bold text-gray-400">{user.joinedDate}</span>
                            </td>
                            <td className="px-8 py-6">
                              <UserStatusBadge status={user.status} />
                            </td>
                            <td className="px-8 py-6 text-right">
                              <div className="flex items-center justify-end gap-3">
                                <button onClick={() => handleOpenUserModal(user)} className="p-2.5 rounded-lg bg-[#0B0E14] border border-[#1E2530] text-gray-400 hover:text-white hover:border-gray-600 transition-all">
                                  <Edit2 size={16} />
                                </button>
                                <button onClick={() => setDeletingUserId(user.id)} className="p-2.5 rounded-lg bg-[#0B0E14] border border-red-500/20 text-red-500/60 hover:text-red-500 hover:bg-red-500/10 hover:border-red-500/40 transition-all">
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={5} className="px-8 py-20 text-center">
                            <div className="flex flex-col items-center justify-center">
                              <Users size={48} className="text-gray-700 mb-4" />
                              <h4 className="text-lg font-bold text-white mb-1">No Users Found</h4>
                              <p className="text-sm text-gray-500">Try refining your search or add a new user manually.</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'Payout Settings' && (
            <div className="space-y-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                 <div>
                   <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Payout Settings</h2>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {payoutAccounts.map(payout => (
                  <motion.div 
                    key={payout.id}
                    layout
                    className={`border rounded-3xl p-6 relative transition-all group ${
                      payout.isPrimary 
                        ? 'bg-blue-600/5 border-blue-500/40 shadow-xl shadow-blue-500/10' 
                        : 'bg-[#12161E] border-[#1E2530] hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-8">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                        payout.type === 'bank' ? 'bg-blue-600/10 text-blue-500' : 
                        payout.type === 'upi' ? 'bg-green-600/10 text-green-500' : 'bg-purple-600/10 text-purple-500'
                      }`}>
                        {payout.type === 'bank' ? <Building2 size={24} /> : payout.type === 'upi' ? <Smartphone size={24} /> : <Globe size={24} />}
                      </div>
                      <div className="flex items-center gap-2">
                        {payout.status === 'verified' ? (
                          <div className="flex items-center gap-1.5 bg-green-500/10 text-green-500 text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-lg border border-green-500/20">
                            <ShieldCheck size={10} /> Verified
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 bg-yellow-500/10 text-yellow-500 text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-lg border border-yellow-500/20">
                            Pending
                          </div>
                        )}
                        {payout.isPrimary && (
                          <div className="bg-blue-600 text-white text-[8px] font-black uppercase tracking-widest px-2 py-1 rounded-lg">
                            Primary
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1 mb-8">
                      <p className="text-white font-black text-lg">{payout.providerName}</p>
                      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{payout.accountHolder}</p>
                      <p className="text-blue-500 font-mono text-sm tracking-widest mt-2">{payout.identifier}</p>
                      {payout.extraInfo && <p className="text-[10px] text-gray-600 font-medium">{payout.extraInfo}</p>}
                    </div>

                    <div className="flex items-center gap-2 pt-6 border-t border-[#1E2530]">
                       <button 
                        onClick={() => handleOpenPayoutModal(payout)}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#0B0E14] text-gray-400 text-[10px] font-black uppercase tracking-widest hover:text-white transition-all"
                       >
                         <Edit2 size={12} /> Edit
                       </button>
                       <button 
                        onClick={() => handleDeletePayout(payout.id)}
                        className="w-10 flex items-center justify-center h-9 rounded-xl bg-red-500/5 text-red-500/40 hover:text-red-500 transition-all border border-transparent hover:border-red-500/20"
                       >
                         <Trash2 size={14} />
                       </button>
                       {!payout.isPrimary && (
                         <button 
                          onClick={() => togglePrimaryPayout(payout.id)}
                          className="px-3 h-9 rounded-xl bg-blue-600/10 text-blue-500 text-[10px] font-black uppercase tracking-widest border border-blue-500/20 hover:bg-blue-600 hover:text-white transition-all"
                         >
                           Set Primary
                         </button>
                       )}
                    </div>
                  </motion.div>
                ))}

                <button 
                  onClick={() => handleOpenPayoutModal()}
                  className="border-2 border-dashed border-[#1E2530] rounded-3xl flex flex-col items-center justify-center p-10 group hover:border-blue-500/40 hover:bg-blue-600/5 transition-all min-h-[280px]"
                >
                   <div className="w-16 h-16 rounded-full bg-[#12161E] border border-[#1E2530] flex items-center justify-center text-gray-600 mb-6 group-hover:scale-110 transition-transform group-hover:text-blue-500 group-hover:border-blue-500/20">
                      <Plus size={32} />
                   </div>
                   <p className="text-white font-black text-sm uppercase tracking-widest">Add Account</p>
                   <p className="text-gray-600 text-[10px] font-bold mt-2 text-center max-w-[160px]">Bank, UPI, or PayPal account for receiving platform payouts.</p>
                </button>
              </div>

              <div className="bg-blue-600/10 border border-blue-500/20 rounded-[32px] p-8 flex items-start gap-6">
                 <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20 flex-shrink-0">
                    <ShieldCheck size={24} />
                 </div>
                 <div>
                    <h4 className="text-lg font-black text-white mb-2 uppercase tracking-tight">Security & Payout Frequency</h4>
                    <p className="text-sm text-gray-400 leading-relaxed max-w-3xl">
                      Payouts are processed automatically every 1st and 15th of the month. Verified accounts receive funds 48 hours faster than pending ones.
                    </p>
                 </div>
              </div>
            </div>
          )}

          {activeTab === 'Revenue Reports' && (
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-white mb-1 tracking-tight">Financial Reports</h2>
              <div className="bg-[#12161E] border border-[#1E2530] rounded-[32px] p-20 text-center">
                 <BarChart3 size={48} className="mx-auto mb-6 text-gray-700" />
                 <h3 className="text-xl font-bold mb-2 text-white">Revenue Analytics Placeholder</h3>
                 <p className="text-gray-500 text-sm max-w-md mx-auto">Track earnings, refunds, and subscription metrics.</p>
              </div>
            </div>
          )}

          {activeTab === 'Settings' && (
            <div className="max-w-3xl space-y-8">
               <h2 className="text-3xl font-bold tracking-tight text-white">Portal Settings</h2>
               <div className="bg-[#12161E] border border-[#1E2530] rounded-[32px] divide-y divide-[#1E2530]">
                  <SettingsToggle label="Maintenance Mode" sub="Disable student access for system updates." theme="dark" />
                  <SettingsToggle label="New Test Notifications" sub="Auto-notify students on test publication." active theme="dark" />
               </div>
            </div>
          )}
        </div>
      </main>

      {/* Delete Test Confirmation Modal */}
      <AnimatePresence>
        {deletingTestId && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingTestId(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-md bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl p-10 overflow-hidden text-white">
               <div className="text-center">
                  <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-500">
                    <AlertTriangle size={32} />
                  </div>
                  <h3 className="text-2xl font-black mb-4">Delete Test?</h3>
                  <p className="text-sm text-gray-500 mb-10 leading-relaxed font-medium">
                    This action is permanent and will remove all student analytics for this test. Are you sure?
                  </p>
                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={confirmDeleteTest}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-red-600/20 transition-all active:scale-[0.98]"
                    >
                      Delete Permanently
                    </button>
                    <button 
                      onClick={() => setDeletingTestId(null)}
                      className="w-full font-bold py-4 rounded-2xl border border-[#1E2530] text-gray-500 hover:text-white hover:bg-white/5 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Category Confirmation Modal */}
      <AnimatePresence>
        {deletingCatId && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingCatId(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-md bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl p-10 overflow-hidden text-white">
               <div className="text-center">
                  <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-500">
                    <AlertTriangle size={32} />
                  </div>
                  <h3 className="text-2xl font-black mb-4">Delete Category?</h3>
                  <p className="text-sm text-gray-500 mb-10 leading-relaxed font-medium">
                    This action is permanent. All tests associated with this category will become uncategorized. Are you sure?
                  </p>
                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={confirmDeleteCategory}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-red-600/20 transition-all active:scale-[0.98]"
                    >
                      Delete Permanently
                    </button>
                    <button 
                      onClick={() => setDeletingCatId(null)}
                      className="w-full font-bold py-4 rounded-2xl border border-[#1E2530] text-gray-500 hover:text-white hover:bg-white/5 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete User Confirmation Modal */}
      <AnimatePresence>
        {deletingUserId && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingUserId(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-md bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl p-10 overflow-hidden text-white">
               <div className="text-center">
                  <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-500">
                    <AlertTriangle size={32} />
                  </div>
                  <h3 className="text-2xl font-black mb-4">Remove User?</h3>
                  <p className="text-sm text-gray-500 mb-10 leading-relaxed font-medium">
                    Are you sure you want to remove this user? Their account access and all associated data will be permanently deleted.
                  </p>
                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={confirmDeleteUser}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-red-600/20 transition-all active:scale-[0.98]"
                    >
                      Remove User
                    </button>
                    <button 
                      onClick={() => setDeletingUserId(null)}
                      className="w-full font-bold py-4 rounded-2xl border border-[#1E2530] text-gray-500 hover:text-white hover:bg-white/5 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Question Confirmation Modal */}
      <AnimatePresence>
        {deletingQuestionId !== null && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDeletingQuestionId(null)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-md bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl p-10 overflow-hidden text-white">
               <div className="text-center">
                  <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-red-500">
                    <AlertTriangle size={32} />
                  </div>
                  <h3 className="text-2xl font-black mb-4">Delete Question?</h3>
                  <p className="text-sm text-gray-500 mb-10 leading-relaxed font-medium">
                    This action will permanently remove this question from the test module. This cannot be undone.
                  </p>
                  <div className="flex flex-col gap-4">
                    <button 
                      onClick={confirmDeleteQuestion}
                      className="w-full bg-red-600 hover:bg-red-700 text-white font-black py-4 rounded-2xl shadow-xl shadow-red-600/20 transition-all active:scale-[0.98]"
                    >
                      Delete Permanently
                    </button>
                    <button 
                      onClick={() => setDeletingQuestionId(null)}
                      className="w-full font-bold py-4 rounded-2xl border border-[#1E2530] text-gray-500 hover:text-white hover:bg-white/5 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Manage Questions Modal */}
      <AnimatePresence>
        {isManageQuestionsModalOpen && managingQuestionsTest && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsManageQuestionsModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-4xl bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl overflow-hidden text-white h-[80vh] flex flex-col">
               <div className="p-8 border-b border-[#1E2530] flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black">Manage Questions</h3>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest mt-1">{managingQuestionsTest.title}</p>
                  </div>
                  <button onClick={() => setIsManageQuestionsModalOpen(false)} className="text-gray-500 hover:text-white"><X size={24} /></button>
               </div>
               <div className="flex-1 overflow-y-auto p-10 space-y-6 custom-scrollbar">
                  <div className="flex items-center justify-between mb-8">
                     <div className="flex items-center gap-4">
                        <div className="bg-blue-600/10 text-blue-500 p-3 rounded-xl border border-blue-500/20">
                           <ListOrdered size={20} />
                        </div>
                        <h4 className="text-lg font-black">Question Bank ({currentTestQuestions.length})</h4>
                     </div>
                     <button 
                      onClick={(e) => { e.stopPropagation(); handleOpenQuestionForm(); }}
                      className="bg-blue-600 hover:bg-blue-700 text-white font-black px-6 py-2 rounded-xl text-xs flex items-center gap-2 transition-all"
                     >
                        <Plus size={16} /> Add Question
                     </button>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                     {currentTestQuestions.map((q, i) => (
                        <div key={q.id} className="bg-[#0B0E14] border border-[#1E2530] rounded-2xl p-6 flex items-start gap-6 hover:border-blue-500/30 transition-all group">
                           <div className="w-10 h-10 rounded-full bg-[#12161E] border border-[#1E2530] flex items-center justify-center text-xs font-black text-gray-500">
                              {i + 1}
                           </div>
                           <div className="flex-1">
                              <p className="text-sm font-bold text-gray-300 leading-relaxed mb-4">{q.text}</p>
                              <div className="grid grid-cols-2 gap-3">
                                 {q.options.map((opt, oIdx) => (
                                   <div key={oIdx} className={`rounded-lg p-3 text-[10px] font-bold border ${oIdx === q.correctIndex ? 'bg-green-500/10 border-green-500/20 text-green-500' : 'bg-[#12161E] border-[#1E2530] text-gray-500'}`}>
                                      {String.fromCharCode(65 + oIdx)}. {opt}
                                   </div>
                                 ))}
                              </div>
                           </div>
                           <div className="flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={(e) => { e.stopPropagation(); handleOpenQuestionForm(q); }}
                                className="p-2 text-gray-600 hover:text-white transition-colors"
                              >
                                <Edit2 size={16} />
                              </button>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setDeletingQuestionId(q.id); }}
                                className="p-2 text-gray-600 hover:text-red-500 transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
               <div className="p-8 bg-[#0B0E14] border-t border-[#1E2530] flex justify-end">
                  <button onClick={() => setIsManageQuestionsModalOpen(false)} className="bg-white text-black font-black px-8 py-2.5 rounded-xl text-xs active:scale-95 transition-transform">Close Editor</button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* User CRUD Modal */}
      <AnimatePresence>
        {isUserModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsUserModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-xl bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl overflow-hidden text-white">
               <div className="p-8 border-b border-[#1E2530] flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black">{editingUser ? 'Edit User' : 'New User'}</h3>
                  </div>
                  <button onClick={() => setIsUserModalOpen(false)} className="text-gray-500 hover:text-white transition-colors"><X size={24} /></button>
               </div>
               <form onSubmit={handleSaveUser}>
                 <div className="p-10 space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-500 uppercase px-1">Full Name</label>
                       <input required type="text" value={userFormData.name} onChange={(e) => setUserFormData({...userFormData, name: e.target.value})} placeholder="e.g. John Doe" className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white focus:border-blue-500 outline-none" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-500 uppercase px-1">Email Address</label>
                       <input required type="email" value={userFormData.email} onChange={(e) => setUserFormData({...userFormData, email: e.target.value})} placeholder="e.g. john@example.com" className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white focus:border-blue-500 outline-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase px-1">Role</label>
                        <select value={userFormData.role} onChange={(e) => setUserFormData({...userFormData, role: e.target.value as any})} className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white outline-none focus:border-blue-500 appearance-none">
                          <option value="Student">Student</option>
                          <option value="Admin">Admin</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase px-1">Status</label>
                        <select value={userFormData.status} onChange={(e) => setUserFormData({...userFormData, status: e.target.value as any})} className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white outline-none focus:border-blue-500 appearance-none">
                          <option value="Active">Active</option>
                          <option value="Inactive">Inactive</option>
                          <option value="Suspended">Suspended</option>
                        </select>
                      </div>
                    </div>
                 </div>
                 <div className="p-8 bg-[#0B0E14] flex justify-end gap-4 border-t border-[#1E2530]">
                    <button type="button" onClick={() => setIsUserModalOpen(false)} className="px-6 py-3 rounded-2xl text-xs font-bold text-gray-500 hover:text-white transition-colors">Cancel</button>
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-black px-10 py-3 rounded-2xl shadow-xl shadow-blue-600/20 transition-all">
                       {editingUser ? 'Update User' : 'Create User'}
                    </button>
                 </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Question Add/Edit Modal */}
      <AnimatePresence>
        {isQuestionFormModalOpen && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsQuestionFormModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-2xl bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl overflow-hidden text-white flex flex-col max-h-[90vh]">
               <div className="p-8 border-b border-[#1E2530] flex items-center justify-between">
                  <h3 className="text-2xl font-black">{editingQuestion ? 'Edit Question' : 'Add New Question'}</h3>
                  <button onClick={() => setIsQuestionFormModalOpen(false)} className="text-gray-500 hover:text-white transition-colors"><X size={24} /></button>
               </div>
               <form onSubmit={handleSaveQuestion} className="flex-1 overflow-y-auto custom-scrollbar">
                  <div className="p-10 space-y-8">
                     <div className="space-y-3">
                        <label className="text-[10px] font-black text-gray-500 uppercase px-1">Question Text</label>
                        <textarea 
                          required
                          rows={4} 
                          value={questionFormData.text}
                          onChange={(e) => setQuestionFormData({...questionFormData, text: e.target.value})}
                          placeholder="Type your question here..." 
                          className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white focus:border-blue-500 outline-none resize-none" 
                        />
                     </div>
                     <div className="space-y-4">
                        <label className="text-[10px] font-black text-gray-500 uppercase px-1">Options (Select Correct Answer)</label>
                        {questionFormData.options.map((opt, i) => (
                           <div key={i} className="flex items-center gap-4">
                              <button 
                                type="button"
                                onClick={() => setQuestionFormData({...questionFormData, correctIndex: i})}
                                className={`w-8 h-8 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-all ${questionFormData.correctIndex === i ? 'bg-green-500 border-green-500 text-white' : 'border-[#1E2530] text-gray-700 hover:border-gray-500'}`}
                              >
                                 {questionFormData.correctIndex === i ? <Check size={14} strokeWidth={4} /> : i + 1}
                              </button>
                              <input 
                                required
                                type="text"
                                value={opt}
                                onChange={(e) => {
                                   const newOptions = [...questionFormData.options];
                                   newOptions[i] = e.target.value;
                                   setQuestionFormData({...questionFormData, options: newOptions});
                                }}
                                placeholder={`Option ${i + 1}`}
                                className="flex-1 bg-[#0B0E14] border border-[#1E2530] rounded-xl py-3 px-5 text-sm text-white focus:border-blue-500 outline-none"
                              />
                           </div>
                        ))}
                     </div>
                  </div>
                  <div className="p-8 bg-[#0B0E14] flex justify-end gap-4 border-t border-[#1E2530]">
                    <button type="button" onClick={() => setIsQuestionFormModalOpen(false)} className="px-6 py-3 rounded-2xl text-xs font-bold text-gray-500 hover:text-white transition-colors">Cancel</button>
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-black px-10 py-3 rounded-2xl shadow-xl shadow-blue-600/20 transition-all active:scale-95">
                       {editingQuestion ? 'Update Question' : 'Add Question'}
                    </button>
                  </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Payout CRUD Modal */}
      <AnimatePresence>
        {isPayoutModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsPayoutModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-xl bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl overflow-hidden text-white">
               <div className="p-8 border-b border-[#1E2530] flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-black">{editingPayout ? 'Update Account' : 'New Account'}</h3>
                  </div>
                  <button onClick={() => setIsPayoutModalOpen(false)} className="text-gray-500 hover:text-white"><X size={24} /></button>
               </div>
               <form onSubmit={handleSavePayout}>
                 <div className="p-10 space-y-8">
                    <div className="grid grid-cols-3 gap-4">
                      <PayoutTypeButton active={payoutFormData.type === 'bank'} onClick={() => setPayoutFormData({...payoutFormData, type: 'bank'})} icon={<Building2 size={16} />} label="Bank" />
                      <PayoutTypeButton active={payoutFormData.type === 'upi'} onClick={() => setPayoutFormData({...payoutFormData, type: 'upi'})} icon={<Smartphone size={16} />} label="UPI" />
                      <PayoutTypeButton active={payoutFormData.type === 'paypal'} onClick={() => setPayoutFormData({...payoutFormData, type: 'paypal'})} icon={<Globe size={16} />} label="PayPal" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase">Provider</label>
                        <input required type="text" value={payoutFormData.providerName} onChange={(e) => setPayoutFormData({...payoutFormData, providerName: e.target.value})} className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white focus:border-blue-500" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black text-gray-500 uppercase">Holder</label>
                        <input required type="text" value={payoutFormData.accountHolder} onChange={(e) => setPayoutFormData({...payoutFormData, accountHolder: e.target.value})} className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white focus:border-blue-500" />
                      </div>
                    </div>
                 </div>
                 <div className="p-8 bg-[#0B0E14] flex justify-end gap-4">
                    <button type="submit" className="bg-blue-600 text-white font-black px-10 py-3 rounded-2xl shadow-xl shadow-blue-600/20">Save</button>
                 </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Category CRUD Modal */}
      <AnimatePresence>
        {isCatModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCatModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-xl bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl overflow-hidden text-white">
               <div className="p-8 border-b border-[#1E2530] flex items-center justify-between">
                  <h3 className="text-2xl font-black">{editingCategory ? 'Edit Category' : 'New Category'}</h3>
                  <button onClick={() => setIsCatModalOpen(false)} className="text-gray-500 hover:text-white"><X size={24} /></button>
               </div>
               <form onSubmit={handleSaveCategory}>
                 <div className="p-10 space-y-6">
                    <input required type="text" value={catFormData.name} onChange={(e) => setCatFormData({...catFormData, name: e.target.value})} placeholder="Category Name" className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white" />
                    <textarea required rows={4} value={catFormData.description} onChange={(e) => setCatFormData({...catFormData, description: e.target.value})} placeholder="Description" className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white resize-none" />
                 </div>
                 <div className="p-8 bg-[#0B0E14] flex justify-end gap-4">
                    <button type="submit" className="bg-blue-600 text-white font-black px-10 py-3 rounded-2xl">Save Category</button>
                 </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Create / Edit Test Modal */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCreateModalOpen(false)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="relative w-full max-w-2xl bg-[#12161E] border border-[#1E2530] rounded-[40px] shadow-2xl overflow-hidden text-white">
               <div className="p-8 border-b border-[#1E2530] flex items-center justify-between">
                  <h3 className="text-2xl font-black">{editingTest ? 'Update Test' : 'Create New Test'}</h3>
                  <button onClick={() => setIsCreateModalOpen(false)} className="text-gray-500 hover:text-white"><X size={24} /></button>
               </div>
               <form onSubmit={handleSaveTest}>
                  <div className="p-10 space-y-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-500 uppercase px-1">Test Title</label>
                       <input required type="text" value={testFormData.title} onChange={(e) => setTestFormData({...testFormData, title: e.target.value})} placeholder="e.g. UPSC Prelims Mock 2024" className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white focus:border-blue-500 outline-none" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-500 uppercase px-1">Description</label>
                       <textarea required rows={4} value={testFormData.description} onChange={(e) => setTestFormData({...testFormData, description: e.target.value})} placeholder="Detailed explanation of the test coverage..." className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white resize-none outline-none focus:border-blue-500" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-gray-500 uppercase px-1">Price ($)</label>
                         <input required type="number" value={testFormData.price} onChange={(e) => setTestFormData({...testFormData, price: e.target.value})} placeholder="Price in USD" className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white outline-none focus:border-blue-500" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-black text-gray-500 uppercase px-1">Duration (Mins)</label>
                         <input required type="number" value={testFormData.duration} onChange={(e) => setTestFormData({...testFormData, duration: e.target.value})} placeholder="Minutes" className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white outline-none focus:border-blue-500" />
                      </div>
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-gray-500 uppercase px-1">Category</label>
                       <select value={testFormData.category} onChange={(e) => setTestFormData({...testFormData, category: e.target.value})} className="w-full bg-[#0B0E14] border border-[#1E2530] rounded-2xl py-4 px-6 text-sm text-white outline-none focus:border-blue-500 appearance-none">
                          {INITIAL_CATEGORIES.map(c => <option key={c.id} value={c.name.toUpperCase()}>{c.name}</option>)}
                       </select>
                    </div>
                  </div>
                  <div className="p-8 bg-[#0B0E14] flex justify-end gap-4">
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-black px-10 py-3 rounded-2xl transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                       {editingTest ? 'Update Test' : 'Publish Test'}
                    </button>
                  </div>
               </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const KPICard: React.FC<{ label: string, value: string, sub: string, delta: string, isPositive: boolean, icon: any, deltaColor?: string }> = ({ label, value, sub, delta, isPositive, icon, deltaColor }) => (
  <div className="bg-[#12161E] border border-[#1E2530] rounded-[28px] p-8 shadow-xl relative overflow-hidden group">
    <div className="flex items-start justify-between mb-4 relative z-10">
      <div>
        <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest mb-1">{label}</p>
        <div className="flex items-center gap-3">
          <h3 className="text-4xl font-black text-white">{value}</h3>
          {delta && (
            <span className={`text-[10px] font-black px-2 py-1 rounded-lg bg-[#0B0E14] border border-[#1E2530] flex items-center gap-1 ${deltaColor || (isPositive ? 'text-green-500' : 'text-red-500')}`}>
              {isPositive && <ArrowUpRight size={12} />}
              {!isPositive && <ChevronDown size={12} className="rotate-180" />}
              {delta}
            </span>
          )}
        </div>
        <p className="text-[11px] font-bold text-gray-500 mt-2 lowercase">{sub}</p>
      </div>
      <div className="w-12 h-12 bg-[#0B0E14] border border-[#1E2530] rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
        {icon}
      </div>
    </div>
    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2"></div>
  </div>
);

const AdminDropdown: React.FC<{ value: string, onChange: (v: string) => void, options: string[] }> = ({ value, onChange, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-10 bg-[#0B0E14] border border-[#1E2530] rounded-xl px-4 flex items-center gap-4 text-xs font-bold text-gray-400 hover:text-white transition-all min-w-[140px]"
      >
        <span className="flex-1 text-left">{value}</span>
        <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-[#12161E] border border-[#1E2530] rounded-xl shadow-2xl z-50 overflow-hidden"
          >
            {options.map(opt => (
              <button 
                key={opt}
                onClick={() => { onChange(opt); setIsOpen(false); }}
                className={`w-full px-4 py-3 text-left text-xs font-bold transition-colors ${value === opt ? 'text-blue-500 bg-blue-500/5' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}
              >
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SettingsToggle: React.FC<{ label: string, sub: string, active?: boolean, theme: string }> = ({ label, sub, active = false, theme }) => {
  const [isOn, setIsOn] = useState(active);
  return (
    <div className="p-8 flex items-center justify-between">
       <div>
         <p className={`font-bold mb-1 ${theme === 'dark' ? 'text-white' : 'text-slate-900'}`}>{label}</p>
         <p className="text-xs text-gray-500">{sub}</p>
       </div>
       <button 
        onClick={() => setIsOn(!isOn)}
        className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${isOn ? 'bg-blue-600' : 'bg-gray-800'}`}
       >
          <div className={`w-4 h-4 bg-white rounded-full absolute top-1 transition-all duration-300 ${isOn ? 'right-1' : 'left-1'}`}></div>
       </button>
    </div>
  );
};

const PayoutTypeButton: React.FC<{ active: boolean, onClick: () => void, icon: any, label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    type="button"
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-2xl border transition-all ${
      active 
        ? 'bg-blue-600/10 border-blue-600 text-blue-500' 
        : 'bg-[#0B0E14] border-[#1E2530] text-gray-600 hover:border-gray-700'
    }`}
  >
    {icon}
    <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
  </button>
);

const StatusBadge: React.FC<{ status: 'Active' | 'Draft' | 'Archived' }> = ({ status }) => {
  const styles = {
    Active: 'bg-green-500/10 text-green-500 border-green-500/20',
    Draft: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
    Archived: 'bg-gray-500/10 text-gray-500 border-gray-500/20'
  };
  return (
    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border ${styles[status]}`}>
      {status}
    </span>
  );
};

const UserStatusBadge: React.FC<{ status: 'Active' | 'Inactive' | 'Suspended' }> = ({ status }) => {
  const styles = {
    Active: 'bg-green-500/10 text-green-500 border-green-500/20',
    Inactive: 'bg-gray-500/10 text-gray-500 border-gray-500/20',
    Suspended: 'bg-red-500/10 text-red-500 border-red-500/20'
  };
  return (
    <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg border ${styles[status]}`}>
      {status}
    </span>
  );
};

export default AdminPage;
