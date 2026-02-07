import React from 'react';

const LoginScreen = () => {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-text-primary min-h-screen flex flex-col items-center justify-start p-6">
      <div className="w-full max-w-[400px] flex flex-col items-center mt-12 mb-10">
        <div className="bg-primary/10 p-3 rounded-xl mb-6">
          <span className="material-symbols-outlined text-primary text-3xl">storefront</span>
        </div>
        <h1 className="text-[24px] font-semibold tracking-tight text-slate-900 dark:text-text-primary">Welcome back</h1>
        <p className="text-[15px] text-slate-500 dark:text-text-secondary mt-1">Login to continue managing your store.</p>
      </div>

      <div className="w-full max-w-[400px] bg-white dark:bg-form-card border border-gray-200 dark:border-border-dark rounded-[18px] p-6 shadow-xl">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-500 dark:text-text-secondary ml-1">Phone number</label>
            <div className="relative flex items-center">
              <div className="absolute left-4 flex items-center gap-1 border-r border-gray-200 dark:border-border-dark pr-3 py-1">
                <span className="text-slate-900 dark:text-text-primary text-sm font-medium">+880</span>
                <span className="material-symbols-outlined text-slate-400 dark:text-text-secondary text-sm">expand_more</span>
              </div>
              <input
                className="w-full h-14 pl-24 pr-4 rounded-xl bg-gray-50 dark:bg-[#1C2A38] border border-gray-200 dark:border-border-dark focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-text-primary placeholder:text-slate-400 dark:placeholder:text-text-secondary/50 outline-none transition-all form-input-custom"
                placeholder="01XXXXXXXXX"
                type="tel"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
              <label className="text-sm font-medium text-slate-500 dark:text-text-secondary">Password</label>
            </div>
            <div className="relative flex items-center">
              <input
                className="w-full h-14 px-4 rounded-xl bg-gray-50 dark:bg-[#1C2A38] border border-gray-200 dark:border-border-dark focus:border-primary focus:ring-1 focus:ring-primary text-slate-900 dark:text-text-primary placeholder:text-slate-400 dark:placeholder:text-text-secondary/50 outline-none transition-all form-input-custom"
                placeholder="••••••••"
                type="password"
              />
              <button
                className="absolute right-4 text-slate-400 dark:text-text-secondary hover:text-primary transition-colors flex items-center"
                type="button"
              >
                <span className="material-symbols-outlined">visibility</span>
              </button>
            </div>
            <div className="flex justify-end">
              <a className="text-xs font-medium text-primary hover:text-primary/80 transition-colors" href="#">Forgot password?</a>
            </div>
          </div>

          <button
            className="w-full h-[56px] bg-primary hover:bg-primary/90 text-white font-semibold rounded-[14px] transition-all shadow-lg shadow-primary/20 flex items-center justify-center"
            type="submit"
          >
            Login
          </button>
        </form>

        <div className="relative flex items-center my-8">
          <div className="flex-grow border-t border-gray-200 dark:border-border-dark"></div>
          <span className="mx-4 text-xs font-medium text-slate-400 dark:text-text-secondary uppercase tracking-widest">or</span>
          <div className="flex-grow border-t border-gray-200 dark:border-border-dark"></div>
        </div>

        <div className="space-y-3">
          <button className="w-full h-12 flex items-center justify-center gap-3 border border-gray-200 dark:border-border-dark rounded-xl bg-transparent hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
            <img
              alt="Google"
              className="w-5 h-5 object-contain"
              style={{ width: '20px', height: '20px' }}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgSfHUyRPagwdZekqT_Z80dE2JsjueX0zocXf1pY7yfz1_8f1GXjShw0K56FvEMtw0QUKznoMd5h4ZbOd7OX_311xtpAg9R3yKcorOXbS7xrgskoeoaQqnfiulEwo0RgaYxRFtV5mHbaSitAQCArXAk4N11Hx3BET0JEvDUcazvxMgnimrDdiORM_aXyA7jxXql42Qll6PHKNlz4KFfr6ErmK_ndogCoAG2InfA6mUTChZpWiR7ur2UrUQHl2jMPd0y9E8R36GYFQ"
            />
            <span className="text-sm font-medium text-slate-700 dark:text-text-primary">Continue with Google</span>
          </button>
          <button className="w-full h-12 flex items-center justify-center gap-3 border border-gray-200 dark:border-border-dark rounded-xl bg-transparent hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
            <span className="material-symbols-outlined text-slate-700 dark:text-text-primary text-[20px]">phone_iphone</span>
            <span className="text-sm font-medium text-slate-700 dark:text-text-primary">Continue with Apple</span>
          </button>
        </div>
      </div>

      <div className="mt-8 text-center space-y-6">
        <p className="text-[14px] text-slate-500 dark:text-text-secondary">
          Don’t have an account?
          <a className="text-primary font-semibold hover:text-primary/80 transition-colors ml-1" href="#">Create one</a>
        </p>
        <div className="flex items-center justify-center gap-2 text-[12px] text-slate-400 dark:text-text-secondary pt-4">
          <span className="material-symbols-outlined text-[14px]">lock</span>
          <span>Your data is encrypted and backed up.</span>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent opacity-50"></div>
    </div>
  );
};

export default LoginScreen;
