import React from 'react';

const AuctionDetailScreen = () => {
  return (
    <div className="relative min-h-screen w-full flex flex-col pb-32">
      <div className="relative w-full h-[55vh] shrink-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBQDLJnePNYwiQmAkvJMsWT_slt-e3XUnVHI-fqsj7WiiPTvQQhLtfzsx-Apt5HqlOZOsI2tLlgnH6H2rikbfZ8oc5b1ZMfEjTt5kAwXG8WL6C1UVsYijTm_B9uhti9WP0EaOhT34wcZx5LQ7UF1_f7aIp2QlTXbHsKF3gcHui5dQdhd2eoTThWl_QbCgzSPwIsVWoKB6u7PJ5aoGd6vx85ApRg6oGw3DWWQvTD9Hi4HJS3fyaFMTPlx87kdjzG539-Qv8o7uqD6Ig')" }}>
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-background-dark"></div>
        <div className="absolute top-0 left-0 w-full z-20 flex items-center justify-between p-4 pt-12">
          <button className="flex size-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors">
            <span className="material-symbols-outlined text-[24px]">arrow_back</span>
          </button>
          <div className="flex gap-3">
            <button className="flex size-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-[24px]">favorite</span>
            </button>
            <button className="flex size-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-md text-white hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-[24px]">share</span>
            </button>
          </div>
        </div>
        <div className="absolute top-32 left-4 z-10">
          <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-sm text-white px-3 py-1.5 rounded-full shadow-lg border border-red-500/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            <span className="text-xs font-bold tracking-wider uppercase">Live Now</span>
          </div>
        </div>
        <div className="absolute bottom-12 left-0 w-full flex justify-center gap-2 z-20">
          <div className="h-1.5 w-6 bg-primary rounded-full"></div>
          <div className="h-1.5 w-1.5 bg-white/30 rounded-full"></div>
          <div className="h-1.5 w-1.5 bg-white/30 rounded-full"></div>
          <div className="h-1.5 w-1.5 bg-white/30 rounded-full"></div>
        </div>
      </div>
      <div className="relative z-10 -mt-8 flex flex-col gap-6 rounded-t-[2.5rem] bg-background-light dark:bg-background-dark px-6 pt-10 shadow-[0_-8px_32px_rgba(0,0,0,0.4)]">
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">1968 Rolex Submariner</h1>
            <div className="shrink-0 pt-1">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
            </div>
          </div>
          <div className="flex items-center gap-3 text-sm font-medium text-slate-500 dark:text-[#bab29c]">
            <span>Watches</span>
            <span className="size-1 rounded-full bg-slate-400 dark:bg-white/20"></span>
            <span className="flex items-center gap-1">
              Switzerland 🇨🇭
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-1 py-2">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">Current Bid</span>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-primary tracking-tight">$12,500</span>
            <span className="text-sm font-bold text-green-500 bg-green-500/10 px-2 py-0.5 rounded">+2%</span>
          </div>
        </div>
        <div className="h-px w-full bg-slate-200 dark:bg-white/5"></div>
      </div>
    </div>
  );
};

export default AuctionDetailScreen;
