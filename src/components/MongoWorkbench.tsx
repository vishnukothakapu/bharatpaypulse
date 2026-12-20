import React, { useState, useMemo } from 'react';
import { 
  Database, 
  Table, 
  Layers, 
  Check, 
  Copy, 
  Terminal, 
  Code2, 
  FileJson, 
  Search, 
  CheckCircle2, 
  KeyRound, 
  ChevronRight,
  Server
} from 'lucide-react';
import stateStatsData from '../data/state_statistics.json';
import districtData from '../data/district_summary.json';
import categoryData from '../data/upi_transactions.json';
import kpiData from '../data/quarterly_kpis.json';
import anomalyData from '../data/anomaly_results.json';
import clusterData from '../data/district_clusters.json';
import topData from '../data/top_performers.json';
import userData from '../data/user_statistics.json';

const COLLECTIONS_CONFIG = [
  { name: 'district_statistics', count: 26616, size: '2.95 MB', desc: 'Granular district-level quarterly transactions', sample: districtData },
  { name: 'state_statistics', count: 1224, size: '129.7 KB', desc: 'State-level transaction totals and QoQ growth', sample: stateStatsData },
  { name: 'user_statistics', count: 1224, size: '72.1 KB', desc: 'State user registrations & app open engagement', sample: userData },
  { name: 'district_clusters', count: 783, size: '74.9 KB', desc: 'Digital inclusion composite scores & 4-tier labels', sample: clusterData },
  { name: 'top_performers', count: 680, size: '50.0 KB', desc: 'Top 10 leaderboard rankings by volume and value', sample: topData },
  { name: 'upi_transactions', count: 102, size: '9.1 KB', desc: 'Payment category breakdown (Retail, P2P, Bills)', sample: categoryData },
  { name: 'anomaly_results', count: 85, size: '8.7 KB', desc: 'Outlier volume bursts & statistical Z-Score tests', sample: anomalyData },
  { name: 'quarterly_kpis', count: 34, size: '2.6 KB', desc: 'National macro-level indicators across India', sample: kpiData },
];

export const MongoWorkbench: React.FC = () => {
  const [selectedColName, setSelectedColName] = useState<string>('state_statistics');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [activeSubTab, setActiveSubTab] = useState<'explorer' | 'schema' | 'aggregations' | 'pipeline'>('explorer');
  const [copied, setCopied] = useState<boolean>(false);

  const activeCol = useMemo(() => {
    return COLLECTIONS_CONFIG.find(c => c.name === selectedColName) || COLLECTIONS_CONFIG[0];
  }, [selectedColName]);

  const displayedDocs = useMemo(() => {
    let docs = (activeCol.sample as any[]) || [];
    if (searchTerm) {
      docs = docs.filter(d => JSON.stringify(d).toLowerCase().includes(searchTerm.toLowerCase()));
    }
    return docs.slice(0, 15);
  }, [activeCol, searchTerm]);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sampleJsonSchema = `{
  "$jsonSchema": {
    "bsonType": "object",
    "required": ["year", "quarter", "state", "txn_count", "txn_amount"],
    "properties": {
      "year": {
        "bsonType": "int",
        "minimum": 2018,
        "maximum": 2030,
        "description": "Must be an integer year between 2018 and 2030"
      },
      "quarter": {
        "bsonType": "int",
        "minimum": 1,
        "maximum": 4,
        "description": "Must be 1, 2, 3, or 4"
      },
      "state": {
        "bsonType": "string",
        "description": "Valid Indian State or Union Territory name"
      },
      "txn_count": {
        "bsonType": ["long", "int"],
        "minimum": 0,
        "description": "Total number of transactions completed"
      },
      "txn_amount": {
        "bsonType": "double",
        "minimum": 0,
        "description": "Total transaction amount in INR"
      },
      "avg_txn_value": {
        "bsonType": "double",
        "description": "Computed average ticket size"
      },
      "source": {
        "enum": ["PhonePe Pulse", "NPCI", "RBI"],
        "description": "Authorized data source lineage"
      }
    }
  }
}`;

  return (
    <div className="space-y-5">
      {/* MongoDB Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <Database className="w-5 h-5 text-emerald-600" />
            </span>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                MongoDB Database & Schema Workbench
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                v8.0.4 Community
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl">
            Database: <strong className="text-slate-800 font-mono">bharatpay_intelligence</strong> (8 Collections, 30,748 Documents, 21 B-Tree Indexes).
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="text-xs font-mono bg-slate-900 text-emerald-400 px-3 py-1.5 rounded-lg border border-slate-800 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>mongodb://localhost:27017</span>
          </div>
        </div>
      </div>

      {/* Sub Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <button
          onClick={() => setActiveSubTab('explorer')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeSubTab === 'explorer' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          📁 Collection Data Explorer
        </button>
        <button
          onClick={() => setActiveSubTab('schema')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeSubTab === 'schema' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          🔬 Strict JSON Schema Validator
        </button>
        <button
          onClick={() => setActiveSubTab('aggregations')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeSubTab === 'aggregations' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          ⚡ Aggregation Pipeline Lab
        </button>
        <button
          onClick={() => setActiveSubTab('pipeline')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
            activeSubTab === 'pipeline' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          🔄 ETL Architecture Flow
        </button>
      </div>

      {/* Sub Tab 1: Collection Explorer */}
      {activeSubTab === 'explorer' && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Left Collection List */}
          <div className="bg-white rounded-2xl border border-slate-200 p-3 shadow-xs space-y-1.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1">
              8 Collections ({COLLECTIONS_CONFIG.reduce((a, c) => a + c.count, 0).toLocaleString()} docs)
            </div>
            {COLLECTIONS_CONFIG.map((col) => {
              const isSelected = selectedColName === col.name;
              return (
                <button
                  key={col.name}
                  onClick={() => setSelectedColName(col.name)}
                  className={`w-full text-left p-2.5 rounded-xl text-xs transition-all flex items-center justify-between ${
                    isSelected 
                      ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 font-bold shadow-2xs' 
                      : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <div className="truncate">
                    <div className="font-mono text-[11px] truncate">{col.name}</div>
                    <div className="text-[10px] text-slate-400 font-normal">{col.desc}</div>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 bg-white/80 px-1.5 py-0.5 rounded border border-slate-200">
                    {col.count.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Document Browser */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-700">db.{activeCol.name}.find()</span>
                <p className="text-[11px] text-slate-400">Displaying documents with BSON fields</p>
              </div>

              {/* Search documents */}
              <div className="relative">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter JSON fields..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 w-52"
                />
              </div>
            </div>

            {/* Document JSON Cards */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {displayedDocs.map((doc: any, idx: number) => (
                <div key={idx} className="bg-slate-900 rounded-xl p-3.5 font-mono text-xs border border-slate-800 text-slate-300 relative group">
                  <div className="absolute right-3 top-3 text-[10px] text-slate-500 font-sans">
                    Document #{idx + 1}
                  </div>
                  <pre className="overflow-x-auto text-[11px] leading-relaxed text-emerald-400">
                    {JSON.stringify(doc, null, 2)}
                  </pre>
                </div>
              ))}
              {displayedDocs.length === 0 && (
                <div className="py-12 text-center text-slate-400 text-xs">
                  No documents matched your filter.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sub Tab 2: Schema Validator */}
      {activeSubTab === 'schema' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <KeyRound className="w-5 h-5 text-emerald-600" />
                MongoDB Collection Schema Validation ($jsonSchema)
              </h3>
              <p className="text-xs text-slate-500">
                Enforces type safety, mandatory fields, and geographic constraints in the database.
              </p>
            </div>
            <button
              onClick={() => copyToClipboard(sampleJsonSchema)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-all cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy $jsonSchema'}</span>
            </button>
          </div>

          <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 font-mono text-xs text-emerald-400 overflow-x-auto">
            <pre>{sampleJsonSchema}</pre>
          </div>
        </div>
      )}

      {/* Sub Tab 3: Aggregation Pipelines */}
      {activeSubTab === 'aggregations' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                1. Top State Turnover Aggregation Pipeline
              </h4>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-mono">
                aggregate()
              </span>
            </div>
            <div className="bg-slate-900 rounded-xl p-3 font-mono text-[11px] text-cyan-300 overflow-x-auto">
              <pre>{`db.state_statistics.aggregate([
  { $match: { year: 2024, quarter: 1 } },
  { $group: {
      _id: "$state",
      total_volume: { $sum: "$txn_count" },
      total_amount_crores: { $sum: "$txn_amount_crores" }
  }},
  { $sort: { total_volume: -1 } },
  { $limit: 10 }
])`}</pre>
            </div>
            <p className="text-xs text-slate-500">
              Groups millions of state transactions into a top-10 leaderboard with sub-millisecond execution using the <code className="text-amber-700">state_1_year_1_quarter_1</code> compound index.
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                2. Anomaly Detection Z-Score Aggregation
              </h4>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-mono">
                aggregate()
              </span>
            </div>
            <div className="bg-slate-900 rounded-xl p-3 font-mono text-[11px] text-purple-300 overflow-x-auto">
              <pre>{`db.anomaly_results.aggregate([
  { $match: { severity: "HIGH" } },
  { $project: {
      state: 1,
      period: 1,
      qoq_count_growth: 1,
      z_score: 1,
      anomaly_flags: 1
  }},
  { $sort: { z_score: -1 } }
])`}</pre>
            </div>
            <p className="text-xs text-slate-500">
              Filters high-risk digital volume surges where quarter-on-quarter spike exceeds 2.0 standard deviations from baseline.
            </p>
          </div>
        </div>
      )}

      {/* Sub Tab 4: ETL Architecture Flow */}
      {activeSubTab === 'pipeline' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-6">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">End-to-End Big Data Architecture</h3>
            <p className="text-xs text-slate-500">
              The complete data mining pipeline from raw PhonePe Pulse GitHub repositories to MongoDB and Power BI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Step 1: Ingestion</span>
              <div className="font-bold text-slate-800 text-sm">PhonePe Pulse Git</div>
              <p className="text-slate-600">
                Automated clone of 11,184 nested JSON files covering all quarters, states, and districts.
              </p>
              <div className="font-mono text-[10px] text-amber-700 font-bold">01_collect_data.py</div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
              <span className="text-[10px] font-bold text-slate-500 uppercase">Step 2: Clean & Enrich</span>
              <div className="font-bold text-slate-800 text-sm">Python ETL Engine</div>
              <p className="text-slate-600">
                Removes nulls, extracts ₹ Crores, computes QoQ growth, runs Z-Score tests & K-Means clustering.
              </p>
              <div className="font-mono text-[10px] text-amber-700 font-bold">02_clean_process.py</div>
            </div>

            <div className="p-4 rounded-xl border border-emerald-300 bg-emerald-50/50 space-y-2">
              <span className="text-[10px] font-bold text-emerald-700 uppercase">Step 3: Database</span>
              <div className="font-bold text-emerald-900 text-sm">MongoDB Instance</div>
              <p className="text-slate-600">
                Stores 30,748 documents across 8 collections with 21 compound B-Tree indexes.
              </p>
              <div className="font-mono text-[10px] text-emerald-700 font-bold">03_load_mongodb.py</div>
            </div>

            <div className="p-4 rounded-xl border border-amber-300 bg-amber-50/50 space-y-2">
              <span className="text-[10px] font-bold text-amber-700 uppercase">Step 4: BI Analytics</span>
              <div className="font-bold text-amber-900 text-sm">Power BI & Web App</div>
              <p className="text-slate-600">
                Live interactive dashboards, 45 DAX measures, GIS visualizers, and citizen safety hub.
              </p>
              <div className="font-mono text-[10px] text-amber-700 font-bold">04_connect_powerbi.py</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
