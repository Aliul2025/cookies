import React from 'react';

const Dashboard = () => {
  return (
    <>
      {/* Top Bar */}
      <header className="flex items-center justify-between p-5 pt-8 bg-background-light dark:bg-background-dark sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-12 border-2 border-white/10"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAIRia7GY7lugD0k8Fg9CL3tyLQhzRk1z8HOrsnD0yYQ-Ht9gNXzOR37lRqbawqKJ97PEKJPu9tC5t9VXODq-V-E1AyZ5GbPOBXn1osfJ0NmWq-v_qQyrJNyw5bsXc-gGPRRhXWaEMVrIL-lTUIXhyTl29T5vqPrbH5pQqJhMHMVII3rsCBu2R1IfSuVtrMJ2yx2KHKW3AmXiyUNzoU2IZ0-Xj15KrTixUw-ZhjaRVQ3hf5STbrUGrWOhN1w75W6eHHkH-63Q7s4tc")' }}
            ></div>
            <div className="absolute bottom-0 right-0 size-3 bg-green-500 rounded-full border-2 border-[#111621]"></div>
          </div>
          <div className="flex flex-col">
            <h2 className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Luxe Grocery</h2>
            <p className="text-slate-500 dark:text-slate-400 text-xs font-medium">Sep 23, 2023</p>
          </div>
        </div>
        <button className="flex items-center justify-center size-10 rounded-full bg-white/5 hover:bg-white/10 transition-colors border border-slate-200 dark:border-white/10 text-slate-600 dark:text-white relative">
          <span className="material-symbols-outlined text-[22px]">notifications</span>
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full"></span>
        </button>
      </header>

      {/* Summary Cards (Horizontal Scroll) */}
      <section className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-5 pb-2 no-scrollbar">
        {/* Card 1: Sales */}
        <div className="snap-center shrink-0 min-w-[240px] flex flex-col gap-3 rounded-2xl p-5 bg-white dark:bg-[#1C2230] border border-slate-200 dark:border-white/5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Today's Sales</p>
            <span className="material-symbols-outlined text-[#C9A24D]">payments</span>
          </div>
          <div>
            <p className="text-[#C9A24D] text-3xl font-bold tracking-tight">$4,250.00</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-green-500 text-sm">trending_up</span>
              <p className="text-green-500 text-xs font-semibold">+12% vs yesterday</p>
            </div>
          </div>
        </div>

        {/* Card 2: Profit */}
        <div className="snap-center shrink-0 min-w-[240px] flex flex-col gap-3 rounded-2xl p-5 bg-white dark:bg-[#1C2230] border border-slate-200 dark:border-white/5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Today's Profit</p>
            <span className="material-symbols-outlined text-green-500">savings</span>
          </div>
          <div>
            <p className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">$1,120.50</p>
            <div className="flex items-center gap-1 mt-1">
              <span className="material-symbols-outlined text-green-500 text-sm">trending_up</span>
              <p className="text-green-500 text-xs font-semibold">+8% margin</p>
            </div>
          </div>
        </div>

        {/* Card 3: Due */}
        <div className="snap-center shrink-0 min-w-[240px] flex flex-col gap-3 rounded-2xl p-5 bg-white dark:bg-[#1C2230] border border-red-500/20 shadow-sm relative overflow-hidden">
          <div className="absolute right-0 top-0 p-5 opacity-10">
            <span className="material-symbols-outlined text-red-500 text-6xl">warning</span>
          </div>
          <div className="flex items-center justify-between relative z-10">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Due</p>
            <span className="material-symbols-outlined text-red-500">schedule</span>
          </div>
          <div className="relative z-10">
            <p className="text-slate-900 dark:text-white text-3xl font-bold tracking-tight">$850.00</p>
            <div className="flex items-center gap-1 mt-1">
              <p className="text-red-500 text-xs font-semibold">3 customers overdue</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Grid */}
      <section className="px-5 py-6">
        <div className="grid grid-cols-4 gap-4">
          <button className="flex flex-col items-center gap-2 group">
            <div className="size-14 rounded-2xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20 group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-white text-2xl">point_of_sale</span>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">New Sale</span>
          </button>
          <button className="flex flex-col items-center gap-2 group">
            <div className="size-14 rounded-2xl bg-white dark:bg-[#2A3140] border border-slate-200 dark:border-white/5 flex items-center justify-center group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-slate-900 dark:text-white text-2xl">inventory_2</span>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Add Stock</span>
          </button>
          <button className="flex flex-col items-center gap-2 group">
            <div className="size-14 rounded-2xl bg-white dark:bg-[#2A3140] border border-slate-200 dark:border-white/5 flex items-center justify-center group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-slate-900 dark:text-white text-2xl">group</span>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Customers</span>
          </button>
          <button className="flex flex-col items-center gap-2 group">
            <div className="size-14 rounded-2xl bg-white dark:bg-[#2A3140] border border-slate-200 dark:border-white/5 flex items-center justify-center group-active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-slate-900 dark:text-white text-2xl">bar_chart</span>
            </div>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Reports</span>
          </button>
        </div>
      </section>

      {/* Today's Collections */}
      <section className="px-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Today's Collections</h3>
          <a className="text-primary text-sm font-semibold" href="#">View All</a>
        </div>
        <div className="flex flex-col gap-3">
          {/* Item 1 */}
          <div className="flex items-center justify-between p-4 bg-white dark:bg-[#1C2230] rounded-xl border border-slate-200 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full size-10"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDulXzD6_DE1OBuyQMFmMrDYxOQGaJZdhyoG_K5f1B0IHWyp9dLYo_fg_uxkmgjAoUyTZ893aofql-uTZ_IvHWzIyzB2rk8CL-h7PfS5cUzs9bql5WMpYMos2rReNqgm_22-MWFcWQqF1jtv00FgWzLQjJrBIXDh0Z7SHdh8JYrbTLEemvZNeXEK-J-UcqDrwjbZOVDFkiVbixU-IKKNY4b_gC-REiE_ATEtJTp-sNK70IVoGPMbbVn81bllaAyRwotX476cf3Bw3c")' }}
              ></div>
              <div>
                <p className="text-slate-900 dark:text-white font-medium text-sm">Sarah Jenkins</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">ID: #8839 • 10:42 AM</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-slate-900 dark:text-white font-bold text-sm">$124.50</p>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-green-500/10 text-green-500">Paid</span>
            </div>
          </div>
          {/* Item 2 */}
          <div className="flex items-center justify-between p-4 bg-white dark:bg-[#1C2230] rounded-xl border border-slate-200 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div
                className="bg-center bg-no-repeat bg-cover rounded-full size-10"
                style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBxT7k88z8coDnw5wCQ5OaiD2FGH8DjPp4Y636wMNGu3XbSwNliD0Cbhw4LPvCmHpX8EBaI9_P_erJ-44NvGIr4pHJqbCNKOTD58nm4wHb83e4iGI5XSjXHhFFJJYZrButohG89VzqiIO-v6xRfy-g1QFjNjR9-1cdakTd1LJ5UomITY-F5f9Dc7_UxRc9JwTxbGhXX9hEJCrSuZY3A8Ou2asytH4-73jKrRc0T9iKzQ1HthjcWQO5sNG-craW1Tqusj9NfYxH6MbE")' }}
              ></div>
              <div>
                <p className="text-slate-900 dark:text-white font-medium text-sm">Michael Ross</p>
                <p className="text-slate-500 dark:text-slate-400 text-xs">ID: #9921 • 09:15 AM</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-slate-900 dark:text-white font-bold text-sm">$45.00</p>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-green-500/10 text-green-500">Paid</span>
            </div>
          </div>
        </div>
      </section>

      {/* Low Stock Alert */}
      <section className="px-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Low Stock Alert</h3>
          <span className="size-6 flex items-center justify-center rounded-full bg-red-500 text-white text-xs font-bold">2</span>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-4 p-4 bg-white dark:bg-[#1C2230] rounded-xl border-l-4 border-l-red-500 border-y border-r border-slate-200 dark:border-white/5">
            <div
              className="size-12 bg-slate-100 dark:bg-slate-800 rounded-lg bg-center bg-no-repeat bg-cover"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDBJe_CLFkg5-FaeBseJrScpjxpGoPbylPqHV7n3PZLD-1b7pG5GvvkuCRSMzyPySPZsZKs2WxM6fVBnF2dmhOzD9rdjufWCQaLQPke67jevjlGIk9eLzuKsPTTFiK8v0fYDgJSMLFVWjWBC8gXfV04Atl3dIVRqAT5OVssO2J1SpJY8zVgs1uYDYQcwowMw3PodDxRFuEaucu2E_qj0W7uPApp_zftAAuscaO-TS_5r5I4dAgOseBumGT_5W3Xi2XUi1S53mF_buo")' }}
            ></div>
            <div className="flex-1">
              <p className="text-slate-900 dark:text-white font-medium text-sm">Premium Olive Oil</p>
              <p className="text-red-500 text-xs font-medium">Only 3 units left</p>
            </div>
            <button className="px-3 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold rounded-lg">
              Restock
            </button>
          </div>
          <div className="flex items-center gap-4 p-4 bg-white dark:bg-[#1C2230] rounded-xl border-l-4 border-l-orange-500 border-y border-r border-slate-200 dark:border-white/5">
            <div
              className="size-12 bg-slate-100 dark:bg-slate-800 rounded-lg bg-center bg-no-repeat bg-cover"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAgHZPPV6h0U69H9BQvkQG61bXWyhliYVKsOm3DW7Y3vEm883vcudX9uz6pjwBGWZ8b6w2gR6B-OkAI3tCpev4jnxM5aPATrJpK4j-CiUiGeZybv1Ba_7UoZpY_Ab9Uz-5uPpXOR749Iz8wXtxnI9jxWbneZjBMhC60_C5VjaIVSM59jHMR8mYd4NkdQio2z5eqlWGdOywGFYqLaYnewcT8SBeasLwp5aZgCd1QTtMsg9AfdGi7gnj0IScK-vK7uoP6IEtNMxYShJc")' }}
            ></div>
            <div className="flex-1">
              <p className="text-slate-900 dark:text-white font-medium text-sm">Arabica Coffee</p>
              <p className="text-orange-500 text-xs font-medium">Only 8 units left</p>
            </div>
            <button className="px-3 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold rounded-lg">
              Restock
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Dashboard;
