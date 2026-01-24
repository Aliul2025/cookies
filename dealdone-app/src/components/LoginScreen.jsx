import React from 'react';

const LoginScreen = () => {
  return (
    <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 w-full max-w-md mx-auto">
      <div className="w-full flex flex-col items-center text-center mb-8">
        <div className="mb-6 flex items-center justify-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
            <span className="material-symbols-outlined text-white" style={{ fontSize: '24px' }}>gavel</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-white">DealDone</span>
        </div>
        <h1 className="text-white tracking-tight text-[32px] font-bold leading-tight px-4 pb-2">Welcome back</h1>
        <p className="text-slate-400 text-base font-normal leading-normal px-4 max-w-xs mx-auto">Log in to join live auctions and bid.</p>
      </div>
      <div className="w-full bg-[#121214] border border-white/5 rounded-[24px] p-6 sm:p-8 shadow-2xl backdrop-blur-sm">
        <form action="#" className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Email</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-slate-500 group-focus-within:text-primary transition-colors duration-200">mail</span>
              </div>
              <input className="w-full bg-[#1C1C1E] text-white border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 placeholder:text-slate-600" placeholder="Enter your email" type="email" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-300 ml-1">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-slate-500 group-focus-within:text-primary transition-colors duration-200">lock</span>
              </div>
              <input className="w-full bg-[#1C1C1E] text-white border border-white/10 rounded-2xl py-4 pl-12 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 placeholder:text-slate-600" placeholder="Enter your password" type="password" />
              <button className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors cursor-pointer focus:outline-none" type="button">
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
          </div>
          <div className="flex justify-end">
            <a className="text-sm font-medium text-primary hover:text-primary/80 transition-colors" href="#">Forgot password?</a>
          </div>
          <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold h-14 rounded-full transition-all duration-200 shadow-lg shadow-primary/25 mt-2 flex items-center justify-center gap-2 group">
            <span>Log In</span>
            <span className="material-symbols-outlined text-sm group-hover:translate-x-0.5 transition-transform">arrow_forward</span>
          </button>
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-white/10"></div>
            <span className="flex-shrink-0 mx-4 text-slate-500 text-sm">or</span>
            <div className="flex-grow border-t border-white/10"></div>
          </div>
          <button className="w-full bg-transparent border border-white/10 hover:bg-white/5 text-white font-medium h-14 rounded-full transition-all duration-200 flex items-center justify-center gap-3">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05"></path>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
            </svg>
            Continue with Google
          </button>
        </form>
      </div>
      <div className="mt-8 text-center">
        <p className="text-slate-400 text-sm">
          Don’t have an account?
          <a className="text-primary font-bold hover:text-primary/80 transition-colors ml-1" href="#">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default LoginScreen;
