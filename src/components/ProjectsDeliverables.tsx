import React from 'react';
import { 
  FileText, 
  Download, 
  Database, 
  BarChart3, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  Layers, 
  Code2, 
  ExternalLink,
  Cpu,
  ArrowRight,
  Server,
  FolderGit2,
  BookOpen
} from 'lucide-react';

export const ProjectsDeliverables: React.FC = () => {
  const projectModules = [
    {
      id: '01',
      title: 'Module 1: Automated Data Ingestion & Extraction',
      script: '01_collect_data.py',
      badge: 'Data Engineering',
      status: 'Complete & Verified',
      color: 'blue',
      icon: <FolderGit2 className="w-5 h-5 text-blue-600" />,
      desc: 'Automates extraction of PhonePe Pulse JSON tree covering all 36 Indian states, 700+ districts, and 19,000+ postal pincodes spanning 2018 through 2026.',
      metrics: '11,000+ Raw JSON files parsed • Automated schema validation',
    },
    {
      id: '02',
      title: 'Module 2: Data Cleaning, ETL & Machine Learning',
      script: '02_clean_process.py',
      badge: 'Data Science & ML',
      status: 'Complete & Verified',
      color: 'amber',
      icon: <Cpu className="w-5 h-5 text-amber-600" />,
      desc: 'Performs missing-value imputation, computes QoQ growth velocity, runs Z-Score outlier detection for volume bursts, and trains K-Means clustering (4 digital inclusion tiers).',
      metrics: '85 Statistical anomalies flagged • 783 Districts clustered into 4 tiers',
    },
    {
      id: '03',
      title: 'Module 3: MongoDB Document Store & Schema Workbench',
      script: '03_load_mongodb.py',
      badge: 'NoSQL Database',
      status: 'Complete & Verified',
      color: 'emerald',
      icon: <Database className="w-5 h-5 text-emerald-600" />,
      desc: 'Stores cleaned datasets in high-performance MongoDB collections under database `bharatpay_intelligence`. Configured with strict JSON schema validators and 21 compound B-Tree indexes.',
      metrics: '8 Collections • 30,748 Documents • 21 Compound Indexes',
    },
    {
      id: '04',
      title: 'Module 4: Microsoft Power BI Business Intelligence Suite',
      script: '04_connect_powerbi.py & 00_direct_mongodb_connection.py',
      badge: 'Business Intelligence',
      status: 'Complete & Verified',
      color: 'orange',
      icon: <BarChart3 className="w-5 h-5 text-orange-600" />,
      desc: 'Connects Power BI directly to MongoDB via Python script, providing 30+ production DAX measures (Total Volume, Value ₹ Cr, YoY %, Category Split, Anomaly Flags) and custom JSON theme.',
      metrics: '30+ DAX Measures • Automated Power Query M code • Custom Theme JSON',
    },
    {
      id: '05',
      title: 'Module 5: Interactive Geographic GIS Visualizer',
      script: 'MapVisualizer.tsx',
      badge: 'Geographic Intelligence',
      status: 'Complete & Verified',
      color: 'indigo',
      icon: <MapPin className="w-5 h-5 text-indigo-600" />,
      desc: 'Full-screen Leaflet GIS map with 4 free basemap layers (Detailed Street, Light Canvas, OSM, Satellite). Features smooth fly-to zoom, state-to-district drilldown, and bubble radius metrics.',
      metrics: '36 States/UTs • 700+ District drilldowns • 4 Free Basemap Providers',
    },
    {
      id: '06',
      title: 'Module 6: NPCI Cyber Fraud Prevention & Citizen Security',
      script: 'SafetyFraudHub.tsx',
      badge: 'Cyber Safety & Compliance',
      status: 'Complete & Verified',
      color: 'rose',
      icon: <ShieldCheck className="w-5 h-5 text-rose-600" />,
      desc: 'Empowers citizens with awareness of QR scam signatures, fake payment screenshot APKs, screen-sharing remote hijacking, and emergency escalation through national helpline 1930.',
      metrics: 'Helpline 1930 Integration • NPCI Golden Rule • 4 Real-world Scam Breakdowns',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-amber-600" />
            </span>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Academic Project Deliverables & Research Portfolio
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300">
                BDM Capstone 2026
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl">
            Comprehensive repository overview detailing all 6 big data engineering modules, MongoDB database architecture, Power BI DAX scripts, and IEEE-format academic project report.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <a
            href="/BharatPay_UPI_BigData_Project_Report.pdf"
            download="BharatPay_UPI_BigData_Project_Report.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Download Project Report PDF (12 Pages)</span>
          </a>

          <a
            href="https://github.com/PhonePe/pulse"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-xl transition-all cursor-pointer"
          >
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            <span>PhonePe Pulse Lineage</span>
          </a>
        </div>
      </div>

      {/* Project Scope & Macro Numbers */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Raw Ingestion</span>
          <div className="text-2xl font-black text-slate-900 mt-1">11,000+</div>
          <p className="text-[11px] text-slate-500 mt-0.5">Quarterly JSON files (2018–2026)</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">MongoDB Docs</span>
          <div className="text-2xl font-black text-emerald-700 mt-1">30,748</div>
          <p className="text-[11px] text-slate-500 mt-0.5">8 Collections with compound indexes</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Volume Modeled</span>
          <div className="text-2xl font-black text-amber-600 mt-1">437.4 Billion</div>
          <p className="text-[11px] text-slate-500 mt-0.5">UPI transactions processed</p>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Turnover Analyzed</span>
          <div className="text-2xl font-black text-blue-600 mt-1">₹587.3 Lakh Cr</div>
          <p className="text-[11px] text-slate-500 mt-0.5">Cumulative national UPI turnover</p>
        </div>
      </div>

      {/* Core Project Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-600" />
            <span>Complete Architecture: 6 Project Modules</span>
          </h2>
          <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> 100% Production Ready
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projectModules.map((m) => (
            <div 
              key={m.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between hover:border-slate-300 hover:shadow-md transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-slate-50 border border-slate-200">
                      {m.icon}
                    </span>
                    <span className="text-xs font-mono font-bold text-slate-400">
                      #{m.id}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {m.status}
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-900 leading-snug mb-1">
                  {m.title}
                </h3>
                <span className="text-[11px] font-mono text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded inline-block mb-2">
                  {m.script}
                </span>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {m.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="font-semibold text-slate-500">{m.metrics}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Execution Quick Start Card */}
      <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg border border-slate-800">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Code2 className="w-5 h-5 text-emerald-400" />
            <h3 className="text-sm sm:text-base font-bold text-white">
              Pipeline Execution & Reproduction Commands
            </h3>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-2.5 py-1 rounded-md">
            Python 3.10+ • MongoDB 8.0 • Vite React
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
            <span className="text-amber-400 font-bold"># Step 1: Run Full Backend ETL & MongoDB Load</span>
            <div className="text-slate-300">python 01_collect_data.py</div>
            <div className="text-slate-300">python 02_clean_process.py</div>
            <div className="text-slate-300">python 03_load_mongodb.py --drop-existing</div>
            <div className="text-slate-300">python 04_connect_powerbi.py</div>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-1.5">
            <span className="text-emerald-400 font-bold"># Step 2: Launch Interactive Web App & Deploy</span>
            <div className="text-slate-300">cd web_app</div>
            <div className="text-slate-300">npm run build</div>
            <div className="text-slate-300">npm run preview -- --port 3000</div>
            <div className="text-slate-400"># Deploy to Vercel: npx vercel</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsDeliverables;
