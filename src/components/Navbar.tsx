import React from 'react';
import { 
  MapPin, 
  BarChart3, 
  Database, 
  ShieldAlert, 
  FileText, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

export type TabType = 'map' | 'powerbi' | 'mongo' | 'safety' | 'projects';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  onOpenDossier: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab, onOpenDossier }) => {
  const navItems = [
    {
      id: 'map' as TabType,
      label: 'Interactive Map & GIS',
      description: 'All 36 States & UTs, regional adoption & district drilldowns',
      icon: <MapPin className="w-4 h-4" />
    },
    {
      id: 'powerbi' as TabType,
      label: 'Power BI Analytics Suite',
      description: 'Executive KPIs, growth curves, category shares & recurrence models',
      icon: <BarChart3 className="w-4 h-4" />
    },
    {
      id: 'projects' as TabType,
      label: 'Projects & Deliverables',
      description: '6 Core Modules, Pipeline Scripts, Architecture & Research Report PDF',
      icon: <FileText className="w-4 h-4" />
    },
    {
      id: 'mongo' as TabType,
      label: 'MongoDB Database & Schema',
      description: '8 collections, 30.7k docs, strict JSON schema & aggregations',
      icon: <Database className="w-4 h-4" />
    },
    {
      id: 'safety' as TabType,
      label: 'NPCI Cyber Fraud & Safety',
      description: 'Common UPI scam patterns, 1930 helpline & golden precautions',
      icon: <ShieldAlert className="w-4 h-4" />
    }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo & Title */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-orange-500 to-emerald-600 flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-orange-500/20">
              🇮🇳
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-900 tracking-tight text-base sm:text-lg">
                  BharatPay<span className="text-amber-600">Pulse</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  BDM 2026
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Indian UPI Digital Payment Intelligence & Fraud Mining
              </p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-1 px-1 max-w-full text-xs font-semibold text-slate-600 scrollbar-none">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  title={item.description}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-amber-800 bg-amber-50/80 font-bold border-b-2 border-amber-600 shadow-xs'
                      : 'hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span className={isActive ? 'text-amber-600' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action: Project Dossier */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenDossier}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-all cursor-pointer shadow-2xs hover:text-slate-900"
            >
              <FileText className="w-3.5 h-3.5 text-amber-600" />
              <span className="hidden md:inline">Project Dossier</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
