import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const GrocerySplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/grocery/dashboard');
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="bg-background-light dark:bg-background-dark font-display h-screen w-full overflow-hidden select-none">
      <div className="relative flex h-full w-full flex-col items-center justify-between py-12">
        {/* Background Glow Effect */}
        <div className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center">
          <div className="w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px]"></div>
        </div>

        {/* Top Spacer */}
        <div className="flex-1"></div>

        {/* Center Content: Logo & Subtitle */}
        <div className="relative z-10 flex flex-col items-center justify-center text-center px-6">
          {/* Icon/Logo Mark */}
          <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/5 shadow-2xl backdrop-blur-sm">
            <span className="material-symbols-outlined text-slate-900 dark:text-white text-[32px]">storefront</span>
          </div>

          {/* Main Title */}
          <h1 className="text-slate-900 dark:text-white tracking-tight text-4xl md:text-5xl font-bold leading-tight drop-shadow-lg">
            RK Store
          </h1>

          {/* Separator Line */}
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-slate-200 dark:via-white/20 to-transparent my-4"></div>

          {/* Subtitle */}
          <p className="text-secondary-text text-sm font-medium tracking-wide uppercase opacity-80">
            Smart Inventory • Sales • Due Management
          </p>
        </div>

        {/* Bottom Content: Loading Indicator & Version */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-end w-full max-w-xs px-8 pb-8">
          {/* Luxury Loading Bar */}
          <div className="w-full flex flex-col items-center gap-3">
            <div className="w-full h-[2px] bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-1/3 rounded-full shadow-[0_0_10px_rgba(36,99,235,0.5)] ml-0 animate-[shimmer_2s_infinite]"></div>
            </div>
            <span className="text-xs text-slate-400 dark:text-white/30 tracking-widest uppercase font-medium">Loading Experience</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GrocerySplashScreen;
