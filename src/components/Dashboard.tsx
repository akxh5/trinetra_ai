import React, { useState, useEffect } from 'react';
import { Shield, Users, TrendingUp, AlertTriangle, Megaphone, UserPlus, DoorOpen, Clock } from 'lucide-react';
import { MetricsCard } from './MetricsCard';
import { ActionButton } from './ActionButton';
import { MetricData, User } from '../types';

interface DashboardProps {
  user: User;
  onNavigate: (page: 'home') => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onNavigate }) => {
  const [metrics, setMetrics] = useState<MetricData>({
    peopleCount: 12847,
    chaosScore: 2.4,
    riskLevel: 'safe',
    lastUpdated: new Date()
  });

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

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl p-6 mb-8 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Shield className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Trinetra Dashboard</h1>
              <p className="text-gray-600">Welcome back, {user.role === 'admin' ? 'Administrator' : 'Volunteer'}</p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('home')}
            className="text-gray-600 hover:text-gray-800 transition-colors duration-200 px-4 py-2 rounded-lg hover:bg-white/20"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Metrics Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <MetricsCard
          title="People Count"
          value={metrics.peopleCount.toLocaleString()}
          icon={Users}
          subtitle="Current attendees"
          color="text-blue-600"
        />
        
        <MetricsCard
          title="Chaos Score"
          value={metrics.chaosScore.toFixed(1)}
          icon={TrendingUp}
          subtitle="Real-time analysis"
          color="text-purple-600"
        />
        
        <MetricsCard
          title="Risk Level"
          value={
            <div className="flex items-center">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskLevelBg(metrics.riskLevel)}`}>
                {metrics.riskLevel.toUpperCase()}
              </span>
            </div>
          }
          icon={AlertTriangle}
          subtitle="System assessment"
          color={getRiskLevelColor(metrics.riskLevel)}
        />
      </div>

      {/* Last Updated */}
      <div className="flex items-center justify-center mb-8">
        <div className="backdrop-blur-sm bg-white/15 border border-white/25 rounded-lg px-4 py-2">
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="w-4 h-4 mr-2" />
            Last updated: {metrics.lastUpdated.toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Action Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <ActionButton
          title="Trigger PA Announcement"
          icon={Megaphone}
          onClick={() => handleAction('PA Announcement')}
          color="from-orange-500 to-red-500"
          glowColor="hover:shadow-orange-500/25"
        />
        
        <ActionButton
          title="Deploy Volunteers"
          icon={UserPlus}
          onClick={() => handleAction('Deploy Volunteers')}
          color="from-green-500 to-teal-500"
          glowColor="hover:shadow-green-500/25"
        />
        
        <ActionButton
          title="Open Smart Gate"
          icon={DoorOpen}
          onClick={() => handleAction('Smart Gate')}
          color="from-indigo-500 to-purple-500"
          glowColor="hover:shadow-indigo-500/25"
        />
      </div>

      {/* Future Alert Panel Placeholder */}
      <div className="backdrop-blur-md bg-white/15 border border-white/25 rounded-2xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-700 mb-4 flex items-center">
          <AlertTriangle className="w-5 h-5 mr-2" />
          Recent Alerts
        </h3>
        <div className="text-center text-gray-500 py-8">
          <p>All systems operating normally</p>
          <p className="text-sm mt-2">No alerts at this time</p>
        </div>
      </div>
    </div>
  );
};