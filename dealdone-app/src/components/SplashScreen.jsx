import React from 'react';

const SplashScreen = () => {
  return (
    <div className="relative flex h-full min-h-screen w-full flex-col items-center justify-between bg-luxury-bg group/design-root overflow-hidden selection:bg-luxury-gold selection:text-luxury-bg">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-luxury-gold/5 blur-[100px] rounded-full pointer-events-none"></div>
      <div className="flex-1"></div>
      <div className="flex flex-col items-center justify-center z-10 animate-pulse-slow">
        <h1 className="text-luxury-gold text-[42px] font-extrabold tracking-wide leading-tight px-4 text-center text-glow select-none">
          DealDone
        </h1>
        <div className="mt-5">
          <p className="text-luxury-text-muted text-[11px] font-medium tracking-[0.3em] uppercase leading-normal text-center select-none">
            Live Auction Show
          </p>
        </div>
      </div>
      <div className="flex-1 flex flex-col justify-end pb-12 w-full items-center z-10">
        <div className="w-6 h-6 border-2 border-luxury-bg border-t-luxury-gold/80 rounded-full animate-spin"></div>
      </div>
    </div>
  );
};

export default SplashScreen;
