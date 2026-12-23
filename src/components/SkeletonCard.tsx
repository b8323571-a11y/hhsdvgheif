import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="rounded-3xl bg-white/30 dark:bg-[#111625]/30 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-lg overflow-hidden animate-pulse">
      <div className="aspect-square w-full bg-slate-200 dark:bg-slate-800" />
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="h-3 w-20 bg-slate-200 dark:bg-slate-700 rounded-full" />
          <div className="h-3 w-10 bg-slate-200 dark:bg-slate-700 rounded-full" />
        </div>
        <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-700 rounded-full" />
        <div className="h-3 w-full bg-slate-200 dark:bg-slate-700 rounded-full" />
        <div className="h-3 w-2/3 bg-slate-200 dark:bg-slate-700 rounded-full" />
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div>
            <div className="h-2 w-10 bg-slate-200 dark:bg-slate-700 rounded-full mb-1" />
            <div className="h-5 w-24 bg-slate-200 dark:bg-slate-700 rounded-full" />
          </div>
          <div className="h-9 w-9 bg-slate-200 dark:bg-slate-700 rounded-xl" />
        </div>
      </div>
    </div>
  );
};
