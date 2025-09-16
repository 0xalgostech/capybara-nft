import React from 'react';
import { Sparkles } from 'lucide-react';

interface PopupNotificationProps {
  show: boolean;
}

export const PopupNotification: React.FC<PopupNotificationProps> = ({ show }) => {
  if (!show) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      <div className="popup-backdrop absolute inset-0" />
      <div className="relative bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-6 rounded-xl shadow-2xl animate-fade-in-out flex items-center gap-3">
        <Sparkles className="w-6 h-6" />
        <span className="text-xl font-semibold">Coming Soon!</span>
      </div>
    </div>
  );
};