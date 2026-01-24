import React from 'react';

const HomeScreen = () => {
  return (
    <div className="relative flex flex-col min-h-screen w-full mx-auto max-w-md bg-background-light dark:bg-background-dark overflow-x-hidden pb-24 shadow-2xl">
      <header className="sticky top-0 z-40 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md transition-colors duration-300 border-b border-white/5">
        <div className="flex items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary" style={{ fontSize: '28px' }}>gavel</span>
            <h1 className="text-xl font-bold tracking-tight text-black dark:text-white">DealDone</h1>
          </div>
          <button className="relative group p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-black dark:text-white" style={{ fontSize: '24px' }}>tune</span>
          </button>
        </div>
        <div className="flex gap-3 px-5 pb-4 overflow-x-auto no-scrollbar">
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-black dark:bg-white px-5 shadow-sm transition-transform active:scale-95">
            <span className="text-white dark:text-background-dark text-sm font-semibold">All</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-white border border-gray-200 dark:border-none dark:bg-surface-dark px-5 transition-transform active:scale-95">
            <span className="text-black dark:text-white/80 text-sm font-medium">Watches</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-white border border-gray-200 dark:border-none dark:bg-surface-dark px-5 transition-transform active:scale-95">
            <span className="text-black dark:text-white/80 text-sm font-medium">Cars</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-white border border-gray-200 dark:border-none dark:bg-surface-dark px-5 transition-transform active:scale-95">
            <span className="text-black dark:text-white/80 text-sm font-medium">Art</span>
          </button>
          <button className="flex h-9 shrink-0 items-center justify-center rounded-full bg-white border border-gray-200 dark:border-none dark:bg-surface-dark px-5 transition-transform active:scale-95">
            <span className="text-black dark:text-white/80 text-sm font-medium">Jewelry</span>
          </button>
        </div>
      </header>
      <main className="flex flex-col gap-6 p-5">
        <h2 className="text-2xl font-bold text-black dark:text-white leading-tight">Trending Now</h2>
        <div className="group relative flex flex-col overflow-hidden rounded-xl bg-white dark:bg-surface-dark shadow-sm dark:shadow-none ring-1 ring-black/5 dark:ring-white/5 transition-all hover:ring-primary/50">
          <div className="relative w-full aspect-[4/3] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10"></div>
            <img alt="1967 Shelby Mustang" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjZ25o3CdHGWwKaF1IkEDH1O8cV-wdOkZ01CHKdwc0ljNlZJ62XvN_2lGcoB_sOIV_rNK17oGtgINaANHtfw8nHqXqOE4B9JxDEed0Ln-4pOX1kiJVUyZ52aN4tvyMBodLogzlY5sj5S2JCxKMWxVk38jvwHZ3bkIwxbLOOrVxFbw0GPtMmizQw_2fuK61t7R_BVzBvQH6ezpFQHQjbigxpagzJvkVNS_pQg4o0cDBvVrmUYHWdRhwXaavQxa25Yu7WuxIypNRhtg" />
            <div className="absolute top-3 left-3 z-20">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/90 backdrop-blur-sm px-3 py-1 text-xs font-bold text-black shadow-lg">
                <span className="block h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse"></span>
                LIVE
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3 p-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">Vintage Cars</p>
                <h3 className="mt-1 text-lg font-bold text-black dark:text-white">1967 Shelby Mustang</h3>
              </div>
              <button className="rounded-full bg-gray-100 dark:bg-white/5 p-2 text-gray-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-[20px]">favorite</span>
              </button>
            </div>
            <div className="h-px w-full bg-gray-100 dark:bg-white/5"></div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Current Bid</p>
                <p className="text-xl font-bold text-primary">$245,000</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500 dark:text-gray-400">Ends in</p>
                <p className="text-sm font-semibold text-black dark:text-white">2h 15m</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HomeScreen;
