import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, UserCheck, Shield, Eye } from 'lucide-react';
import { LanguageToggle } from './LanguageToggle';
import { Language, translations } from '../utils/translations';
import { UserRole } from '../types';

interface AuthPageProps {
  onNavigate: (page: 'home' | 'dashboard') => void;
  onLogin: (email: string, role: UserRole) => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onNavigate, onLogin, language, onLanguageChange }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('admin');
  const [isLogin, setIsLogin] = useState(true);
  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, role);
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative">
      {/* Language Toggle - Top Right */}
      <div className="absolute top-6 right-6">
        <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
      </div>

      {/* Back button */}
      <button
        onClick={() => onNavigate('home')}
        className="absolute top-6 left-6 flex items-center text-gray-600 hover:text-gray-800 transition-colors duration-200"
      >
        <ArrowLeft className="w-5 h-5 mr-2" />
        {t.back}
      </button>

      {/* Auth Card */}
      <div className="backdrop-blur-md bg-white/25 border border-white/40 rounded-2xl p-8 shadow-2xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Eye className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {isLogin ? t.welcomeBack : t.joinTrinetra}
          </h2>
          <p className="text-gray-600">
            {isLogin ? t.signInAccount : t.createAccount}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.emailAddress}
            </label>
            <div className="relative">
              <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 backdrop-blur-sm bg-white/30 border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder={t.enterEmail}
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {t.password}
            </label>
            <div className="relative">
              <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 backdrop-blur-sm bg-white/30 border border-white/50 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                placeholder={t.enterPassword}
                required
              />
            </div>
          </div>

          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              {t.selectRole}
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="admin"
                  checked={role === 'admin'}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="sr-only"
                />
                <div className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  role === 'admin' 
                    ? 'border-blue-500 bg-blue-50/50' 
                    : 'border-white/50 bg-white/20 hover:border-white/70'
                }`}>
                  <Shield className="w-6 h-6 mx-auto mb-2 text-blue-600" />
                  <div className="text-center text-sm font-medium text-gray-700">
                    {t.admin}
                  </div>
                </div>
              </label>
              
              <label className="cursor-pointer">
                <input
                  type="radio"
                  name="role"
                  value="volunteer"
                  checked={role === 'volunteer'}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="sr-only"
                />
                <div className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                  role === 'volunteer' 
                    ? 'border-green-500 bg-green-50/50' 
                    : 'border-white/50 bg-white/20 hover:border-white/70'
                }`}>
                  <UserCheck className="w-6 h-6 mx-auto mb-2 text-green-600" />
                  <div className="text-center text-sm font-medium text-gray-700">
                    {t.volunteer}
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 hover:from-blue-700 hover:to-purple-700"
          >
            {isLogin ? t.signIn : t.createAccountBtn}
          </button>
        </form>

        {/* Toggle Auth Mode */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-blue-600 hover:text-blue-800 transition-colors duration-200 font-medium"
          >
            {isLogin ? t.noAccount : t.haveAccount}
          </button>
        </div>
      </div>
    </div>
  );
};