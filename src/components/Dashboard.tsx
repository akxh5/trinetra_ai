import React, { useState, useEffect } from 'react';
import { Shield, Users, TrendingUp, AlertTriangle, Megaphone, UserPlus, DoorOpen, Clock, Eye, MapPin, Radio, CheckCircle } from 'lucide-react';
import { LanguageToggle } from './LanguageToggle';
import { Language, translations } from '../utils/translations';
import { MetricsCard } from './MetricsCard';
import { ActionButton } from './ActionButton';
import { MetricData, User } from '../types';

interface DashboardProps {
  user: User;
  onNavigate: (page: 'home') => void;
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate, language, onLanguageChange }) => {
  const [metrics, setMetrics] = useState<MetricData>({
    peopleCount: 12847,
    chaosScore: 2.4,
    riskLevel: 'safe',
    lastUpdated: new Date()
  });
  const t = translations[language];

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        peopleCount: prev.peopleCount + Math.floor(Math.random() * 20 - 10),
        chaosScore: Math.max(0, Math.min(10, prev.chaosScore + (Math.random() * 0.4 - 0.2))),
        lastUpdated: new Date()
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'safe': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'danger': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getRiskLevelBg = (level: string) => {
    switch (level) {
      case 'safe': return 'bg-green-100/60 text-green-800';
      case 'warning': return 'bg-yellow-100/60 text-yellow-800';
      case 'danger': return 'bg-red-100/60 text-red-800';
      default: return 'bg-gray-100/60 text-gray-800';
    }
  };

  const handleAction = (action: string) => {
    // Simulate action feedback
    console.log(`${action} action triggered by ${user.role}`);
  };

  const getRiskLevelText = (level: string) => {
    switch (level) {
      case 'safe': return t.safe;
      case 'warning': return t.warning;
      case 'danger': return t.danger;
      default: return level.toUpperCase();
    }
  };

  const renderAdminDashboard = () => (
    <>
      {/* Metrics Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricsCard
          title={t.peopleCount}
          value={metrics.peopleCount.toLocaleString()}
          icon={Users}
          subtitle={t.currentAttendees}
          color="text-blue-600"
        />
        
        <MetricsCard
          title={t.chaosScore}
          value={metrics.chaosScore.toFixed(1)}
          icon={TrendingUp}
          subtitle={t.realTimeAnalysis}
          color="text-purple-600"
        />
        
        <MetricsCard
          title={t.riskLevel}
          value={
            <div className="flex items-center">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelBg(metrics.riskLevel)}`}>
                {getRiskLevelText(metrics.riskLevel)}
              </span>
            </div>
          }
          icon={AlertTriangle}
          subtitle={t.systemAssessment}
          color={getRiskLevelColor(metrics.riskLevel)}
        />
      </div>

      {/* Admin Action Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <ActionButton
          title={t.triggerPA}
          icon={Megaphone}
          onClick={() => handleAction('PA Announcement')}
          color="from-orange-500 to-red-500"
          glowColor="hover:shadow-orange-500/25"
        />
        
        <ActionButton
          title={t.deployVolunteers}
          icon={UserPlus}
          onClick={() => handleAction('Deploy Volunteers')}
          color="from-green-500 to-teal-500"
          glowColor="hover:shadow-green-500/25"
        />
        
        <ActionButton
          title={t.openSmartGate}
          icon={DoorOpen}
          onClick={() => handleAction('Smart Gate')}
          color="from-indigo-500 to-purple-500"
          glowColor="hover:shadow-indigo-500/25"
        />
      </div>
    </>
  );

  const renderVolunteerDashboard = () => (
    <>
      {/* Volunteer Metrics Section - Limited view */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <MetricsCard
          title={t.currentArea}
          value={t.zoneAMainGate}
          icon={MapPin}
          subtitle={t.yourLocation}
          color="text-blue-600"
        />
        
        <MetricsCard
          title={t.riskLevel}
          value={
            <div className="flex items-center">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelBg(metrics.riskLevel)}`}>
                {getRiskLevelText(metrics.riskLevel)}
              </span>
            </div>
          }
          icon={AlertTriangle}
          subtitle={t.areaStatus}
          color={getRiskLevelColor(metrics.riskLevel)}
        />
      </div>

      {/* Volunteer Action Panel */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <ActionButton
          title={t.reportIncident}
          icon={AlertTriangle}
          onClick={() => handleAction('Report Incident')}
          color="from-red-500 to-pink-500"
          glowColor="hover:shadow-red-500/25"
        />
        
        <ActionButton
          title={t.requestBackup}
          icon={Radio}
          onClick={() => handleAction('Request Backup')}
          color="from-yellow-500 to-orange-500"
          glowColor="hover:shadow-yellow-500/25"
        />
      </div>

      {/* Volunteer Tasks */}
      <div className="backdrop-blur-md bg-white/15 border border-white/25 rounded-2xl p-6 shadow-lg mb-8">
        <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
          <CheckCircle className="w-5 h-5 mr-2" />
          {t.currentTasks}
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-white/20 rounded-lg">
            <span className="text-gray-700">{t.monitorCrowd}</span>
            <span className="px-2 py-1 bg-green-100/60 text-green-800 rounded-full text-xs font-medium">{t.active}</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-white/20 rounded-lg">
            <span className="text-gray-700">{t.assistElderly}</span>
            <span className="px-2 py-1 bg-blue-100/60 text-blue-800 rounded-full text-xs font-medium">{t.ongoing}</span>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="min-h-screen p-6">
      {/* Language Toggle - Top Right */}
      <div className="absolute top-6 right-6">
        <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
      </div>

      {/* Header */}
      <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 mb-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Eye className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{t.dashboardTitle}</h1>
              <p className="text-gray-600">{user.role === 'admin' ? t.welcomeAdmin : t.welcomeVolunteer}</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('home')}
            className="text-gray-600 hover:text-gray-800 transition-colors duration-200 px-4 py-2 rounded-lg hover:bg-white/20"
          >
            {t.logout}
          </button>
        </div>
      </div>

      {/* Role-based Dashboard Content */}
      {user.role === 'admin' ? renderAdminDashboard() : renderVolunteerDashboard()}

      {/* Last Updated */}
      <div className="flex items-center justify-center mb-8">
        <div className="backdrop-blur-sm bg-white/15 border border-white/25 rounded-lg px-4 py-2">
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2" />
            {t.lastUpdated}: {metrics.lastUpdated.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Alert Panel */}
      <div className="backdrop-blur-md bg-white/15 border border-white/25 rounded-2xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2" />
          {user.role === 'admin' ? t.systemAlerts : t.areaNotifications}
        </h3>
        <div className="text-center text-gray-500 py-8">
          <p>{t.allSystemsNormal}</p>
          <p className="text-sm mt-2">{user.role === 'admin' ? t.noSystemAlerts : t.noAreaNotifications}</p>
        </div>
      </div>
    </div>
  );
};