import React from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../utils/translations';

interface LanguageToggleProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, onLanguageChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <Globe className="w-4 h-4 text-gray-600" />
      <div className="relative backdrop-blur-sm bg-white/20 border border-white/30 rounded-lg p-1 flex">
        <button
          onClick={() => onLanguageChange('en')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
            language === 'en'
              ? 'bg-white/40 text-gray-800 shadow-sm'
              : 'text-gray-600 hover:text-gray-800 hover:bg-white/20'
          }`}
        >
          EN
        </button>
        <button
          onClick={() => onLanguageChange('hi')}
          className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-200 ${
            language === 'hi'
              ? 'bg-white/40 text-gray-800 shadow-sm'
              : 'text-gray-600 hover:text-gray-800 hover:bg-white/20'
          }`}
        >
          हिं
        </button>
      </div>
    </div>
  );
};