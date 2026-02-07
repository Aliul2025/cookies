import React from 'react';

const SplashScreen = () => {
  return (
    <div className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-background-dark text-text-primary font-display antialiased">
      <div className="absolute inset-0 particles opacity-30 pointer-events-none"></div>
      <div className="absolute inset-0 vignette pointer-events-none"></div>

      <div className="z-10 flex flex-col items-center">
        <div className="glass-container w-24 h-24 rounded-logo flex items-center justify-center mb-6">
          <div className="relative">
            <span className="text-primary text-4xl font-bold tracking-tighter italic">RK</span>
            <div className="absolute inset-0 bg-primary/25 blur-xl -z-10"></div>
          </div>
        </div>
        <h1 className="text-text-primary text-[20px] font-semibold tracking-wide mb-1">RK Store</h1>
        <p className="text-text-secondary text-[13px] font-normal tracking-tight">Retail. Due. Inventory. POS.</p>
      </div>

      <div className="absolute bottom-16 w-full px-8 max-w-sm">
        <div className="flex flex-col gap-3">
          <div className="h-1 w-full bg-border-color rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-1000 ease-out" style={{ width: '65%' }}></div>
          </div>
          <div className="flex justify-center">
            <div className="h-1 w-1 bg-primary/40 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>

      {/* Hidden element from design ref, likely for preload or asset reference */}
      <div className="hidden">
        <div className="relative h-px w-px" data-alt="Abstract dark luxury gradient texture with micro particles" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuATtpBzT9gEAGGqsUJrxrGoQ_AgLw7B5q6_G8LBY_cPbUzt5TxyfFbzkZWaAiEqfjYpfw-UXjuFcDcviaw9eHUyAu-7yNBkoZ1O8vg0TXzbXEvUen3FWKj1GkMgbocFGLxsn9Ns149uF8ygwW5pOoENps580R-ACe-9VVJIxGRKKL3uU2iBxCBr5JbeN7q0spd-_Jeb7BtiAryFmL6A1rHE3V10pYEL3HgZEBuIot8a8mrPuggS8Mq58FgEmtHTkYnWL8DfFdSwkQk")' }}>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
