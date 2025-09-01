import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface ActionButtonProps {
  title: string;
  icon: LucideIcon;
  onClick: () => void;
  color?: string;
  glowColor?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({ 
  title, 
  icon: Icon, 
  onClick, 
  color = 'from-blue-600 to-purple-600',
  glowColor = 'hover:shadow-blue-500/25' 
}) => {
  return (
    <button
      onClick={onClick}
      className={`group relative backdrop-blur-md bg-gradient-to-r ${color} text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl ${glowColor} transition-all duration-300 hover:scale-105 w-full`}
    >
      <div className="flex flex-col items-center space-y-4">
        <div className="p-4 bg-white/20 rounded-full group-hover:bg-white/30 transition-colors duration-300">
          <Icon className="w-8 h-8" />
        </div>
        <span className="text-lg font-semibold">{title}</span>
      </div>
      
      {/* Subtle glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </button>
  );
};