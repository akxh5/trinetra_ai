import React, { useState } from 'react';
import { HomePage } from './components/HomePage';
import { AuthPage } from './components/AuthPage';
import { Dashboard } from './components/Dashboard';
import { Page, User, UserRole, Language } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<Language>('en');

  const handleLogin = (email: string, role: UserRole) => {
    setUser({ email, role });
  };

  const handleNavigate = (page: Page) => {
    if (page === 'home') {
      setUser(null);
    }
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} language={language} onLanguageChange={setLanguage} />;
      case 'auth':
        return <AuthPage onNavigate={handleNavigate} onLogin={handleLogin} language={language} onLanguageChange={setLanguage} />;
      case 'dashboard':
        return user ? <Dashboard user={user} onNavigate={handleNavigate} language={language} onLanguageChange={setLanguage} /> : null;
      default:
        return <HomePage onNavigate={handleNavigate} language={language} onLanguageChange={setLanguage} />;
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated Background Gradient */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-slate-100 via-gray-50 to-zinc-100 opacity-70"></div>
        <div className="absolute top-0 left-0 w-1/2 h-1/2 bg-gradient-to-br from-amber-200/30 to-orange-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-tl from-blue-200/30 to-purple-200/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 bg-gradient-to-r from-yellow-200/20 to-amber-200/20 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      {/* Page Content */}
      <div className="relative z-10 transition-all duration-500 ease-in-out">
        {renderPage()}
      </div>
    </div>
  );
}

export default App;