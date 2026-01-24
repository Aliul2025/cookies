import React from 'react';

const AppShell = ({ children }) => {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-display antialiased text-slate-900 dark:text-white">
      <div className="relative flex h-full min-h-screen w-full flex-col max-w-md mx-auto overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default AppShell;
