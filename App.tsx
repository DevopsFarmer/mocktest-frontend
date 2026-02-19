
import React, { useState, useEffect, useCallback } from 'react';
import { motion as motionBase, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WelcomeBanner from './components/WelcomeBanner';
import StatsCard from './components/StatsCard';
import LearningCard from './components/LearningCard';
import RecommendationCard from './components/RecommendationCard';
import BrowsePage from './components/BrowsePage';
import MyTestsPage from './components/MyTestsPage';
import HistoryPage from './components/HistoryPage';
import ProfilePage from './components/ProfilePage';
import SupportPage from './components/SupportPage';
import GuidelinesPage from './components/GuidelinesPage';
import PerformancePage from './components/PerformancePage';
import AuthPage from './components/AuthPage';
import TestPage from './components/TestPage';
import NotificationsPage from './components/NotificationsPage';
import TestDetailPage from './components/TestDetailPage';
import TestPurchasePage from './components/TestPurchasePage';
import CheckoutPage from './components/CheckoutPage';
import TestAnalysisPage from './components/TestAnalysisPage';
import SettingsPage from './components/SettingsPage';
import AdminPage from './components/AdminPage';
import { STATS, CURRENT_LEARNING, RECOMMENDATIONS, NOTIFICATIONS as INITIAL_NOTIFICATIONS, BROWSE_TESTS, MY_TESTS as INITIAL_MY_TESTS, USER_PROFILE as INITIAL_PROFILE } from './constants';
import { AppNotification, TestItem, EnrolledTest, UserProfile, AdminTab } from './types';

const motion = motionBase as any;

export type AppView = 'dashboard' | 'browse' | 'my-tests' | 'history' | 'profile' | 'support' | 'guidelines' | 'performance' | 'exam-session' | 'notifications' | 'test-detail' | 'test-purchase' | 'checkout' | 'test-analysis' | 'settings' | 'admin-panel';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [currentView, setCurrentView] = useState<AppView>('dashboard');
  const [activeAdminTab, setActiveAdminTab] = useState<AdminTab>('Dashboard');
  const [activeExamTitle, setActiveExamTitle] = useState("");
  const [resumeIndex, setResumeIndex] = useState(0);
  const [selectedTestData, setSelectedTestData] = useState<TestItem | null>(null);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [myTests, setMyTests] = useState<EnrolledTest[]>(INITIAL_MY_TESTS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Handle initial role routing
  useEffect(() => {
    if (isAuthenticated) {
      if (userProfile.role === 'admin') {
        setCurrentView('admin-panel');
        setActiveAdminTab('Dashboard');
      } else {
        setCurrentView('dashboard');
      }
    }
  }, [isAuthenticated]);

  useEffect(() => {
    document.body.className = theme === 'dark' ? 'bg-[#0B0E14] text-gray-200' : 'bg-[#F8FAFC] text-slate-900';
  }, [theme]);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentView('dashboard');
  };

  const startExam = (title: string, startIndex: number = 0) => {
    setActiveExamTitle(title);
    setResumeIndex(startIndex);
    setCurrentView('exam-session');
  };

  const handleTestSubmit = (title: string, score: number, total: number) => {
    setMyTests(prev => {
      const exists = prev.find(t => t.title === title);
      if (exists) {
        return prev.map(t => t.title === title ? { 
          ...t, 
          status: 'Completed' as const, 
          progress: 100, 
          score, 
          totalQuestions: total,
          lastAccessed: 'Just now'
        } : t);
      } else {
        const testData = BROWSE_TESTS.find(bt => bt.title === title);
        const newItem: EnrolledTest = {
          id: testData?.id || Date.now().toString(),
          title,
          category: testData?.category || 'GENERAL',
          progress: 100,
          lastAccessed: 'Just now',
          image: testData?.image || 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&auto=format&fit=crop',
          status: 'Completed',
          score,
          totalQuestions: total
        };
        return [newItem, ...prev];
      }
    });

    const completionNotification: AppNotification = {
      id: Date.now().toString(),
      title: 'Exam Submitted!',
      description: `You've successfully completed ${title}. Your results are ready for review.`,
      time: 'Just now',
      isRead: false,
      type: 'success'
    };
    setNotifications(prev => [completionNotification, ...prev]);
    setActiveExamTitle(title);
    setCurrentView('test-analysis');
  };

  const viewTestDetail = (test: TestItem) => {
    setSelectedTestData(test);
    setCurrentView('test-detail');
  };

  const viewPurchasePage = (test: TestItem) => {
    setSelectedTestData(test);
    setCurrentView('test-purchase');
  };

  const handleCheckout = (test: TestItem) => {
    setSelectedTestData(test);
    setCurrentView('checkout');
  };

  const handleViewAnalysis = (title: string) => {
    setActiveExamTitle(title);
    setCurrentView('test-analysis');
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const handleAddToWishlist = useCallback((test: TestItem) => {
    if (myTests.some(t => t.id === test.id)) {
      const alreadyExistsNotification: AppNotification = {
        id: Date.now().toString(),
        title: 'Already in Wishlist',
        description: `${test.title} is already saved in your wishlist.`,
        time: 'Just now',
        isRead: false,
        type: 'info'
      };
      setNotifications(prev => [alreadyExistsNotification, ...prev]);
      return;
    }
    
    const newWishlistItem: EnrolledTest = {
      id: test.id,
      title: test.title,
      category: test.category,
      progress: 0,
      lastAccessed: 'Never',
      image: test.image,
      status: 'Wishlist'
    };
    
    setMyTests(prev => [newWishlistItem, ...prev]);
    
    const newNotification: AppNotification = {
      id: Date.now().toString(),
      title: 'Added to Wishlist',
      description: `${test.title} has been added to your wishlist.`,
      time: 'Just now',
      isRead: false,
      type: 'success'
    };
    setNotifications(prev => [newNotification, ...prev]);
  }, [myTests]);

  const handleRemoveFromWishlist = useCallback((testId: string) => {
    setMyTests(prev => prev.filter(t => t.id !== testId));
    const removeNotification: AppNotification = {
      id: Date.now().toString(),
      title: 'Removed from Wishlist',
      description: 'The test has been removed from your wishlist.',
      time: 'Just now',
      isRead: false,
      type: 'info'
    };
    setNotifications(prev => [removeNotification, ...prev]);
  }, []);

  const handleWishlistEnroll = (testId: string) => {
    const testData = BROWSE_TESTS.find(t => t.id === testId);
    if (testData) {
      viewPurchasePage(testData);
    }
  };

  const handleNavClick = (id: string) => {
    setCurrentView(id as AppView);
    setIsSidebarOpen(false);
  };

  const handleAdminNavClick = (tab: AdminTab) => {
    setActiveAdminTab(tab);
    setCurrentView('admin-panel');
    setIsSidebarOpen(false);
  };

  const toggleAdminRole = () => {
    const newRole = userProfile.role === 'admin' ? 'student' : 'admin';
    setUserProfile(prev => ({ ...prev, role: newRole }));
    
    // Automatically route to the relevant dashboard when switching roles
    if (newRole === 'admin') {
      setCurrentView('admin-panel');
      setActiveAdminTab('Dashboard');
    } else {
      setCurrentView('dashboard');
    }
  };

  if (!isAuthenticated) {
    return <AuthPage onLogin={handleLogin} />;
  }

  const wishlistedIds = myTests.filter(t => t.status === 'Wishlist').map(t => t.id);
  const isDark = theme === 'dark';

  const renderView = () => {
    switch (currentView) {
      case 'admin-panel':
        return (
          <div className={`flex h-screen overflow-hidden ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
            <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 lg:relative lg:translate-x-0`}>
              <Sidebar 
                onNavClick={handleNavClick} 
                onAdminNavClick={handleAdminNavClick}
                activeId={currentView} 
                activeAdminTab={activeAdminTab}
                onClose={() => setIsSidebarOpen(false)} 
                theme={theme} 
                userRole={userProfile.role} 
                onToggleRole={toggleAdminRole} 
              />
            </div>
            <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
               <AdminPage 
                activeTab={activeAdminTab} 
                setActiveTab={setActiveAdminTab}
                onBack={() => setActiveAdminTab('Dashboard')} 
                onNavigate={handleNavClick} 
               />
            </div>
          </div>
        );
      case 'dashboard':
        return (
          <motion.div 
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`flex h-screen overflow-hidden font-sans relative transition-colors duration-300 ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}
          >
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setIsSidebarOpen(false)}
                  className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
                />
              )}
            </AnimatePresence>

            <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 lg:relative lg:translate-x-0`}>
              <Sidebar 
                onNavClick={handleNavClick} 
                onAdminNavClick={handleAdminNavClick}
                activeId={currentView} 
                activeAdminTab={activeAdminTab}
                onClose={() => setIsSidebarOpen(false)} 
                theme={theme} 
                userRole={userProfile.role} 
                onToggleRole={toggleAdminRole} 
              />
            </div>

            <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
              <Header 
                notifications={notifications}
                onMarkAllAsRead={markAllNotificationsAsRead}
                onClearAll={clearNotifications}
                onViewAll={() => setCurrentView('notifications')}
                onNotificationClick={markNotificationAsRead}
                onProfileClick={() => handleNavClick('profile')} 
                onSupportClick={() => handleNavClick('support')}
                onGuidelinesClick={() => handleNavClick('guidelines')}
                onMenuClick={() => setIsSidebarOpen(true)}
                title="Dashboard"
                theme={theme}
              />
              <main className="flex-1 overflow-y-auto px-4 sm:px-8 pb-12 custom-scrollbar">
                <div className="max-w-[1400px] mx-auto mt-6">
                  <WelcomeBanner onReviewClick={() => setCurrentView('performance')} />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8">
                    {STATS.map((stat, idx) => (
                      <motion.div
                        key={stat.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <StatsCard stat={stat} theme={theme} />
                      </motion.div>
                    ))}
                  </div>

                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
                    <LearningCard 
                      data={CURRENT_LEARNING} 
                      onStartExam={(title) => startExam(title, Math.floor(CURRENT_LEARNING.progress / 100 * 45))} 
                      onViewDetails={(title) => {
                        const test = BROWSE_TESTS.find(t => t.title === title) || {
                          id: CURRENT_LEARNING.id,
                          title: CURRENT_LEARNING.title,
                          category: CURRENT_LEARNING.category,
                          rating: 4.8,
                          duration: 120,
                          questions: 45,
                          difficulty: 'Expert',
                          image: CURRENT_LEARNING.image,
                          createdAt: Date.now()
                        } as TestItem;
                        viewTestDetail(test);
                      }}
                      theme={theme}
                    />
                  </motion.div>

                  <div className="flex items-center justify-between mb-6 mt-10">
                    <h3 className={`text-xl font-bold transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Recommended</h3>
                    <button onClick={() => setCurrentView('browse')} className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center gap-1.5 group">
                      View All
                      <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    {RECOMMENDATIONS.map((item, idx) => (
                      <motion.div key={item.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: idx * 0.15 }}>
                        <RecommendationCard 
                          data={item} 
                          onEnrollClick={() => viewPurchasePage(BROWSE_TESTS.find(b => b.title.includes(item.title)) || BROWSE_TESTS[0])} 
                          onStartExam={(title) => item.isOwned ? startExam(title, 0) : viewTestDetail(BROWSE_TESTS.find(b => b.title.includes(title)) || BROWSE_TESTS[0])} 
                          theme={theme}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </main>
            </div>
          </motion.div>
        );
      case 'test-purchase':
        return (
          <div className="flex h-screen overflow-hidden">
            <TestPurchasePage 
              test={selectedTestData!} 
              onBack={() => setCurrentView('browse')} 
              onNavigate={handleNavClick} 
              onCheckout={() => handleCheckout(selectedTestData!)} 
              onAddToWishlist={handleAddToWishlist}
              onRemoveFromWishlist={(testId) => handleRemoveFromWishlist(testId)}
              isWishlisted={selectedTestData ? wishlistedIds.includes(selectedTestData.id) : false}
              theme={theme}
            />
          </div>
        );
      case 'checkout':
        return (
          <div className="flex h-screen overflow-hidden">
            <CheckoutPage 
              test={selectedTestData!} 
              onBack={() => setCurrentView('test-purchase')} 
              onNavigate={handleNavClick} 
              theme={theme}
            />
          </div>
        );
      case 'test-detail':
        return (
          <div className="flex h-screen overflow-hidden">
            <TestDetailPage 
              test={selectedTestData!} 
              onBack={() => setCurrentView('browse')} 
              onStart={startExam}
              onNavigate={handleNavClick}
              theme={theme}
            />
          </div>
        );
      case 'test-analysis':
        return (
          <div className="flex h-screen overflow-hidden">
            <TestAnalysisPage 
              testTitle={activeExamTitle}
              onBack={() => setCurrentView('my-tests')}
              onRetake={() => startExam(activeExamTitle, 0)}
              onNavigate={handleNavClick}
              theme={theme}
            />
          </div>
        );
      case 'exam-session':
        return (
          <div className="flex h-screen overflow-hidden">
            <TestPage 
              onExit={() => setCurrentView('my-tests')}
              onSubmit={(score, total) => handleTestSubmit(activeExamTitle, score, total)}
              testTitle={activeExamTitle}
              startingQuestionIndex={resumeIndex}
              theme={theme}
            />
          </div>
        );
      case 'settings':
        return (
          <motion.div key="settings" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`flex h-screen overflow-hidden font-sans relative transition-colors duration-300 ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
            <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 lg:relative lg:translate-x-0`}>
              <Sidebar 
                onNavClick={handleNavClick} 
                onAdminNavClick={handleAdminNavClick}
                activeId={currentView} 
                activeAdminTab={activeAdminTab}
                onClose={() => setIsSidebarOpen(false)} 
                theme={theme} 
                userRole={userProfile.role} 
                onToggleRole={toggleAdminRole} 
              />
            </div>
            <div className="flex-1 flex flex-col h-full overflow-hidden">
              <Header 
                notifications={notifications}
                onMarkAllAsRead={markAllNotificationsAsRead}
                onClearAll={clearNotifications}
                onViewAll={() => setCurrentView('notifications')}
                onNotificationClick={markNotificationAsRead}
                onProfileClick={() => handleNavClick('profile')} 
                onSupportClick={() => handleNavClick('support')}
                onGuidelinesClick={() => handleNavClick('guidelines')}
                onMenuClick={() => setIsSidebarOpen(true)}
                title="Settings"
                theme={theme}
              />
              <div className="flex-1 overflow-hidden">
                <SettingsPage 
                  theme={theme} 
                  onThemeToggle={(newTheme) => setTheme(newTheme)} 
                  onBack={() => setCurrentView('dashboard')} 
                />
              </div>
            </div>
          </motion.div>
        );
      default:
        return (
          <div className={`flex h-screen overflow-hidden transition-colors duration-300 ${isDark ? 'bg-[#0B0E14]' : 'bg-[#F8FAFC]'}`}>
            <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 lg:relative lg:translate-x-0`}>
              <Sidebar 
                onNavClick={handleNavClick} 
                onAdminNavClick={handleAdminNavClick}
                activeId={currentView} 
                activeAdminTab={activeAdminTab}
                onClose={() => setIsSidebarOpen(false)} 
                theme={theme} 
                userRole={userProfile.role} 
                onToggleRole={toggleAdminRole} 
              />
            </div>
            <div className="flex-1 flex flex-col h-full overflow-hidden">
              <Header 
                notifications={notifications}
                onMarkAllAsRead={markAllNotificationsAsRead}
                onClearAll={clearNotifications}
                onViewAll={() => setCurrentView('notifications')}
                onNotificationClick={markNotificationAsRead}
                onProfileClick={() => handleNavClick('profile')} 
                onSupportClick={() => handleNavClick('support')}
                onGuidelinesClick={() => handleNavClick('guidelines')}
                onMenuClick={() => setIsSidebarOpen(true)}
                title={currentView === 'browse' ? 'Browse Tests' : currentView.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(' ')}
                theme={theme}
              />
              <div className="flex-1 overflow-hidden">
                {currentView === 'browse' && <BrowsePage theme={theme} wishlistedIds={wishlistedIds} notifications={notifications} onMarkAllAsRead={markAllNotificationsAsRead} onClearAll={clearNotifications} onViewAll={() => setCurrentView('notifications')} onNotificationClick={markNotificationAsRead} onBack={() => setCurrentView('dashboard')} onNavigate={handleNavClick} onTestSelect={viewTestDetail} onEnrollSelect={viewPurchasePage} onAddToWishlist={handleAddToWishlist} />}
                {currentView === 'my-tests' && <MyTestsPage theme={theme} tests={myTests} onBack={() => setCurrentView('dashboard')} onResume={(title, startIndex) => startExam(title, startIndex)} onViewAnalysis={handleViewAnalysis} onRemoveFromWishlist={handleRemoveFromWishlist} onEnroll={handleWishlistEnroll} />}
                {currentView === 'history' && <HistoryPage theme={theme} onBack={() => setCurrentView('dashboard')} />}
                {currentView === 'profile' && <ProfilePage theme={theme} onBack={() => setCurrentView('dashboard')} onLogout={handleLogout} onNavigate={handleNavClick} />}
                {currentView === 'performance' && <PerformancePage theme={theme} onBack={() => setCurrentView('dashboard')} />}
                {currentView === 'notifications' && <NotificationsPage theme={theme} notifications={notifications} onMarkAllAsRead={markAllNotificationsAsRead} onClearAll={clearNotifications} onBack={() => setCurrentView('dashboard')} onNotificationClick={markNotificationAsRead} />}
                {currentView === 'support' && <SupportPage onBack={() => setCurrentView('dashboard')} theme={theme} />}
                {currentView === 'guidelines' && <GuidelinesPage onBack={() => setCurrentView('dashboard')} theme={theme} />}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <AnimatePresence mode="wait">
      {renderView()}
    </AnimatePresence>
  );
};

export default App;
