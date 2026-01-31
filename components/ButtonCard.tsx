
import React from 'react';

interface ButtonCardProps {
  title: string;
  children: React.ReactNode;
}

export const ButtonCard: React.FC<ButtonCardProps> = ({ title, children }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors group">
      <div className="mb-8 min-h-[64px] flex items-center justify-center">
        {children}
      </div>
      <p className="text-slate-500 font-medium text-sm group-hover:text-slate-300 transition-colors">
        {title}
      </p>
    </div>
  );
};
