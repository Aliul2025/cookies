import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';

const GroceryLayout = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'text-primary' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200';
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white antialiased overflow-x-hidden min-h-screen">
      <div className="relative flex h-full min-h-screen w-full flex-col pb-24 max-w-md mx-auto shadow-2xl bg-background-light dark:bg-background-dark">
        <Outlet />

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 w-full max-w-md bg-white/80 dark:bg-[#111621]/90 backdrop-blur-lg border-t border-slate-200 dark:border-white/5 pb-6 pt-3 px-6 z-50">
          <div className="flex justify-between items-center">
            {/* Tab 1: Dashboard (Active) */}
            <Link to="/grocery/dashboard" className={`flex flex-col items-center gap-1 ${isActive('/grocery/dashboard')}`}>
              <span className="material-symbols-outlined text-[26px] fill-1">dashboard</span>
              <span className="text-[10px] font-semibold">Home</span>
            </Link>

            {/* Tab 2: Products */}
            <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
              <span className="material-symbols-outlined text-[26px]">inventory_2</span>
              <span className="text-[10px] font-medium">Products</span>
            </button>

            {/* Tab 3: New Sale (FAB style, middle) */}
            <button className="flex flex-col items-center gap-1 -mt-8">
              <div className="size-14 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/40 ring-4 ring-white dark:ring-[#111621]">
                <span className="material-symbols-outlined text-white text-[28px]">add</span>
              </div>
              <span className="text-[10px] font-medium text-slate-400 mt-1">Sales</span>
            </button>

            {/* Tab 4: Due */}
            <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
              <span className="material-symbols-outlined text-[26px]">account_balance_wallet</span>
              <span className="text-[10px] font-medium">Due</span>
            </button>

            {/* Tab 5: Settings */}
            <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
              <span className="material-symbols-outlined text-[26px]">settings</span>
              <span className="text-[10px] font-medium">Settings</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default GroceryLayout;
