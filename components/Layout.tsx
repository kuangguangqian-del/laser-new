
import React from 'react';
import { AppTab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, onTabChange }) => {
  const navItems = [
    { id: AppTab.QUERY, label: '情报概览', icon: 'fa-search' },
    { id: AppTab.ANALYSIS, label: '贸易分析', icon: 'fa-chart-line' },
    { id: AppTab.LINKEDIN_TRENDS, label: '领英动态', icon: 'fa-linkedin-in' },
    { id: AppTab.CUSTOMER_SEARCH, label: '精准获客', icon: 'fa-user-plus' },
    { id: AppTab.HS_LIBRARY, label: 'HS 编码库', icon: 'fa-book' },
    { id: AppTab.POLICY, label: '政策解读', icon: 'fa-shield-alt' },
    { id: AppTab.COMMUNITY, label: '互动社区', icon: 'fa-comments' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-[#0f172a] text-white p-6 flex-shrink-0 flex flex-col z-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
            <i className="fas fa-microchip text-xl"></i>
          </div>
          <h1 className="font-bold text-lg leading-tight tracking-tight">Laser Intel<br/><span className="text-blue-400 text-sm font-medium">Global Hub</span></h1>
        </div>

        <nav className="space-y-1.5 flex-1 overflow-y-auto pr-2 news-scroll">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 group ${
                activeTab === item.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-900/40'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <i className={`fab ${item.icon.startsWith('fa-linkedin') ? 'fa-linkedin-in' : 'fas ' + item.icon} w-5 text-center transition-transform group-hover:scale-110`}></i>
              <span className="font-medium text-sm">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-6 pt-6 border-t border-slate-800 text-[10px] text-slate-500">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span className="uppercase tracking-widest font-bold">Live System</span>
          </div>
          <p>© 2025 Photonics Trade Intelligence</p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col bg-[#f8fafc]">
        <header className="h-16 bg-white/80 backdrop-blur-md border-b flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <div className="p-1.5 bg-blue-50 rounded-lg">
              <i className={`fas ${navItems.find(i => i.id === activeTab)?.icon.replace('fab ', '')} text-blue-600 text-sm`}></i>
            </div>
            <span className="text-slate-800 font-bold text-sm">
              {navItems.find(i => i.id === activeTab)?.label}
            </span>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full border border-slate-200">
               <i className="fas fa-bolt text-amber-500 text-[10px]"></i>
               <span className="text-[10px] font-bold text-slate-600">AI AGENT ACTIVE</span>
             </div>
             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 cursor-pointer hover:ring-4 ring-blue-50 transition-all">
               <i className="fas fa-user-tie text-xs"></i>
             </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
