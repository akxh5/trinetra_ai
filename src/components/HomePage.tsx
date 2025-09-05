import React from 'react';
import { Eye } from 'lucide-react';
import { LanguageToggle } from './LanguageToggle';
import { Language, translations } from '../utils/translations';

interface HomePageProps {
  onNavigate: (page: 'auth') => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, language, onLanguageChange }) => {
  const t = translations[language];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      {/* Language Toggle - Top Right */}
      <div className="absolute top-6 right-6">
        <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
      </div>

      <div className="text-center max-w-2xl mx-auto">
        {/* Logo and Title */}
        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <Eye className="w-16 h-16 text-blue-600 mr-4" />
          </div>
          <h1 className="text-6xl font-bold bg-gradient-to-r from-amber-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            {t.title}
          </h1>
        </div>

        {/* Glass Card */}
        <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-12 shadow-xl">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {t.tagline}
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            {language === 'en' 
              ? 'Advanced real-time monitoring and intelligent crowd management to ensure safe and peaceful pilgrimage experiences.'
              : 'सुरक्षित और शांतिपूर्ण तीर्थयात्रा अनुभव सुनिश्चित करने के लिए उन्नत रियल-टाइम निगरानी और बुद्धिमान भीड़ प्रबंधन।'
            }
          </p>
          
          <button
            onClick={() => onNavigate('auth')}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 hover:from-blue-700 hover:to-purple-700"
          >
            {t.getStarted}
          </button>
        </div>

        {/* Floating orbs for visual interest */}
        <div className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-amber-400/20 to-orange-400/20 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
      </div>
    </div>
  );
};