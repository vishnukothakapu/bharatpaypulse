import React, { useState } from 'react';
import { Navbar, TabType } from './components/Navbar';
import { MapVisualizer } from './components/MapVisualizer';
import { PowerBIAnalytics } from './components/PowerBIAnalytics';
import { MongoWorkbench } from './components/MongoWorkbench';
import { SafetyFraudHub } from './components/SafetyFraudHub';
import { ProjectsDeliverables } from './components/ProjectsDeliverables';
import { ProjectDossierModal } from './components/ProjectDossierModal';
import { ExternalLink, Database, BarChart3, ShieldCheck, Heart, Github } from 'lucide-react';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('map');
  const [isDossierOpen, setIsDossierOpen] = useState<boolean>(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-amber-500/20 selection:text-amber-800">
      {/* Top Sticky Navigation */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenDossier={() => setIsDossierOpen(true)}
      />

      {/* Main Tab Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5">
        {activeTab === 'map' && <MapVisualizer />}
        {activeTab === 'powerbi' && <PowerBIAnalytics />}
        {activeTab === 'projects' && <ProjectsDeliverables />}
        {activeTab === 'mongo' && <MongoWorkbench />}
        {activeTab === 'safety' && <SafetyFraudHub />}
      </main>

      {/* Dossier Modal */}
      <ProjectDossierModal 
        isOpen={isDossierOpen} 
        onClose={() => setIsDossierOpen(false)} 
      />

      {/* Footer matching reference platform aesthetic */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-xl">🇮🇳</span>
            <div>
              <div className="font-extrabold text-slate-900">
                BharatPay Pulse — Indian UPI Payment Intelligence
              </div>
              <p className="text-[11px] text-slate-400">
                Big Data Mining (BDM) & Business Intelligence Research Platform • FY2018–2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
            <a 
              href="https://github.com/PhonePe/pulse" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-amber-600 flex items-center gap-1 transition-colors"
            >
              <span>PhonePe Pulse Data</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <a 
              href="https://www.npci.org.in" 
              target="_blank" 
              rel="noreferrer"
              className="hover:text-amber-600 flex items-center gap-1 transition-colors"
            >
              <span>NPCI Switch</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <button 
              onClick={() => setIsDossierOpen(true)}
              className="hover:text-amber-600 cursor-pointer text-amber-700 font-bold"
            >
              Methodology Dossier
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
