import React from 'react';
import { X, Printer, FileText, CheckCircle2, Database, BarChart2, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';

interface ProjectDossierModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDossierModal: React.FC<ProjectDossierModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between z-10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-50 text-amber-600 border border-amber-200">
              <FileText className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
                Academic Project Dossier & Methodology
              </h2>
              <p className="text-xs text-slate-500">
                Big Data Mining (BDM) Capstone • BharatPay Intelligence
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-all cursor-pointer shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 text-slate-800 text-xs sm:text-sm leading-relaxed">
          {/* Executive Overview */}
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" />
              1. Executive Project Summary
            </h3>
            <p className="text-slate-600">
              <strong>BharatPay Pulse</strong> is a big data mining, data engineering, and business intelligence platform built to examine the exponential adoption, regional disparity, and cyber fraud dynamics of India's Unified Payments Interface (UPI). Over 11,000 raw datasets from 2018 through 2024 were ingested, cleaned, stored in an optimized MongoDB document store, and transformed into interactive Power BI intelligence dashboards.
            </p>
          </div>

          {/* Research Objectives */}
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
              2. Core Research Questions Investigated
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                <strong>Regional Velocity:</strong> Which Indian states and districts lead UPI digital payment velocity, and what explains the micro-merchant penetration in Tier-2/Tier-3 corridors?
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                <strong>Digital Exclusion:</strong> How do peripheral districts (e.g. Northeast hill tracts, island territories) perform on composite digital inclusion scoring?
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                <strong>Category Shifts:</strong> How has the UPI ecosystem transitioned from early Peer-to-Peer (P2P) transfers to QR-code micro-merchant retail domination?
              </div>
              <div className="p-3 rounded-xl border border-slate-200 bg-slate-50 space-y-1">
                <strong>Anomaly Detection:</strong> Can statistical Z-score outlier modeling accurately pinpoint volume bursts indicative of seasonal festivals, regional subsidies, or fraud spikes?
              </div>
            </div>
          </div>

          {/* Technology Architecture Table */}
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
              3. Technology Stack & Implementation Deliverables
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-200 text-xs">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-600 uppercase font-bold border-b border-slate-200">
                  <tr>
                    <th className="p-2.5">Pipeline Layer</th>
                    <th className="p-2.5">Technology</th>
                    <th className="p-2.5">Artifacts & Outputs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="p-2.5 font-bold text-slate-800">1. Data Ingestion</td>
                    <td className="p-2.5 font-mono text-amber-700">PhonePe Pulse Git, Python</td>
                    <td className="p-2.5 text-slate-600">11,184 JSON files spanning 2018–2024 across 36 States/UTs</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-slate-800">2. ETL & Cleaning</td>
                    <td className="p-2.5 font-mono text-amber-700">Pandas, NumPy, Z-Score</td>
                    <td className="p-2.5 text-slate-600">Deduplicated tabular CSVs, ₹ Crores conversion, QoQ growth</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-slate-800">3. Big Data Storage</td>
                    <td className="p-2.5 font-mono text-emerald-700">MongoDB v8.0 Community</td>
                    <td className="p-2.5 text-slate-600">8 Collections, 30,748 documents, 21 B-Tree compound indexes</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-slate-800">4. Business Intelligence</td>
                    <td className="p-2.5 font-mono text-blue-700">Power BI Desktop & DAX</td>
                    <td className="p-2.5 text-slate-600">45 DAX measures, 5 dashboard views, custom FinTech dark theme</td>
                  </tr>
                  <tr>
                    <td className="p-2.5 font-bold text-slate-800">5. Web Presentation</td>
                    <td className="p-2.5 font-mono text-purple-700">React, Vite, Leaflet, Tailwind</td>
                    <td className="p-2.5 text-slate-600">GIS Visualizer, Power BI Suite, Mongo Workbench, NPCI Safety Hub</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Key Findings */}
          <div className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-900">
              4. Key Analytical Insights
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside">
              <li><strong>Maharashtra & Karnataka</strong> consistently lead Indian UPI volume, accounting for over 35% of all national payment value.</li>
              <li><strong>Micro-retail transactions</strong> (ticket size &lt; ₹500) constitute over 68% of total volume, reflecting deep daily merchant digitization.</li>
              <li><strong>Digital Inclusion Index</strong> reveals 195 districts requiring targeted PM-WANI Wi-Fi expansion and offline UPI 123PAY adoption.</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>Project: BharatPay Pulse (BDM-2026)</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 font-bold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
