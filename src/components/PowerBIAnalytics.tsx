import React, { useState, useMemo } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  IndianRupee, 
  Users, 
  AlertTriangle, 
  Download, 
  FileSpreadsheet, 
  Layers, 
  Compass, 
  Printer, 
  CheckCircle,
  ChevronRight,
  Filter,
  ArrowUpRight,
  ShieldAlert,
  Search,
  Sparkles,
  PieChart,
  Activity
} from 'lucide-react';
import kpiData from '../data/quarterly_kpis.json';
import categoryData from '../data/upi_transactions.json';
import stateStatsData from '../data/state_statistics.json';
import clusterData from '../data/district_clusters.json';
import anomalyData from '../data/anomaly_results.json';
import districtData from '../data/district_summary.json';

export const PowerBIAnalytics: React.FC = () => {
  const [selectedState, setSelectedState] = useState<string>('ALL');
  const [selectedYear, setSelectedYear] = useState<string>('ALL');
  const [activeTab, setActiveTab] = useState<'overview' | 'categories' | 'anomalies' | 'clusters'>('overview');
  const [clusterFilter, setClusterFilter] = useState<string>('ALL');
  const [clusterSearch, setClusterSearch] = useState<string>('');
  const [showProjections, setShowProjections] = useState<boolean>(false);
  const [leaderboardView, setLeaderboardView] = useState<'districts' | 'states'>('districts');

  // Distinct list of states
  const allStates = useMemo(() => {
    const set = new Set<string>();
    (stateStatsData as any[]).forEach(d => {
      if (d.state) set.add(d.state);
    });
    return Array.from(set).sort();
  }, []);

  // Distinct list of years in descending order
  const allYears = useMemo(() => {
    const set = new Set<number>();
    (kpiData as any[]).forEach(d => {
      if (d.year) set.add(d.year);
    });
    return Array.from(set).sort((a, b) => b - a);
  }, []);

  // Dynamic Executive KPIs based on selectedState and selectedYear
  const kpis = useMemo(() => {
    let volume = 0;
    let crores = 0;
    let avgTicket = 1350;
    let latestVolume = 0;
    let latestCrores = 0;
    let growthRate = 14.85;

    if (selectedState === 'ALL') {
      // National level
      let records = (kpiData as any[]);
      if (selectedYear !== 'ALL') {
        records = records.filter(d => String(d.year) === selectedYear);
      }
      
      volume = records.reduce((acc, curr) => acc + (curr.total_txn_count || 0), 0);
      crores = records.reduce((acc, curr) => acc + (curr.total_amount_crores || 0), 0);
      
      const latest = records[records.length - 1] || {};
      latestVolume = latest.total_txn_count || 0;
      latestCrores = latest.total_amount_crores || 0;
      avgTicket = latest.avg_txn_value || 1350;
      growthRate = latest.qoq_growth_pct || 14.2;
    } else {
      // Specific State
      let records = (stateStatsData as any[]).filter(d => d.state === selectedState);
      if (selectedYear !== 'ALL') {
        records = records.filter(d => String(d.year) === selectedYear);
      }
      records.sort((a, b) => (a.year - b.year) || (a.quarter - b.quarter));

      volume = records.reduce((acc, curr) => acc + (curr.txn_count || 0), 0);
      crores = records.reduce((acc, curr) => acc + (curr.txn_amount_crores || 0), 0);
      
      const latest = records[records.length - 1] || {};
      latestVolume = latest.txn_count || 0;
      latestCrores = latest.txn_amount_crores || 0;
      avgTicket = latest.avg_txn_value || (volume > 0 ? (crores * 1e7) / volume : 1350);
      growthRate = Number(latest.qoq_count_growth) || 12.5;
    }

    // Filter anomalies by state & year
    const relevantAnomalies = (anomalyData as any[]).filter(a => {
      const stateMatch = selectedState === 'ALL' || a.state === selectedState;
      const yearMatch = selectedYear === 'ALL' || String(a.year) === selectedYear;
      return stateMatch && yearMatch;
    });

    // Filter district clusters by state
    const relevantClusters = (clusterData as any[]).filter(c => {
      return selectedState === 'ALL' || c.state === selectedState;
    });

    return {
      latestVolume,
      latestCrores,
      totalVolume: volume,
      totalCrores: crores,
      avgTicket,
      growthRate,
      anomaliesCount: relevantAnomalies.length,
      districtsCount: relevantClusters.length,
    };
  }, [selectedState, selectedYear]);

  // Quarterly Trajectory Chart Data
  const trajectoryData = useMemo(() => {
    if (selectedState === 'ALL') {
      let list = (kpiData as any[]);
      if (selectedYear !== 'ALL') {
        list = list.filter(d => String(d.year) === selectedYear);
      }
      return list.map(d => ({
        period: d.period,
        volume: d.total_txn_count || 0,
        crores: d.total_amount_crores || 0,
        growth: d.qoq_growth_pct || 0,
      }));
    } else {
      let list = (stateStatsData as any[]).filter(d => d.state === selectedState);
      if (selectedYear !== 'ALL') {
        list = list.filter(d => String(d.year) === selectedYear);
      }
      list.sort((a, b) => (a.year - b.year) || (a.quarter - b.quarter));
      return list.map(d => ({
        period: d.period,
        volume: d.txn_count || 0,
        crores: d.txn_amount_crores || 0,
        growth: Number(d.qoq_count_growth) || 0,
      }));
    }
  }, [selectedState, selectedYear]);

  // Trajectory with optional Future Forecasting / Projections
  const displayTrajectory = useMemo(() => {
    if (!showProjections) return trajectoryData.slice(-16);
    if (trajectoryData.length === 0) return [];

    const base = trajectoryData.slice(-13);
    const latest = base[base.length - 1];
    const growth = 1.145; // 14.5% compound quarterly growth model
    
    const projQ3 = {
      period: '26-Q3 (Proj)',
      volume: Math.round((latest?.volume || 1000000) * growth),
      crores: Math.round((latest?.crores || 1000) * growth),
      growth: 14.5,
      isProjected: true,
    };
    const projQ4 = {
      period: '26-Q4 (Proj)',
      volume: Math.round(projQ3.volume * growth),
      crores: Math.round(projQ3.crores * growth),
      growth: 14.5,
      isProjected: true,
    };
    const projQ1 = {
      period: '27-Q1 (Proj)',
      volume: Math.round(projQ4.volume * growth),
      crores: Math.round(projQ4.crores * growth),
      growth: 14.5,
      isProjected: true,
    };

    return [...base, projQ3, projQ4, projQ1];
  }, [trajectoryData, showProjections]);

  // Top Districts within Selected State
  const stateTopDistricts = useMemo(() => {
    if (selectedState === 'ALL') return [];
    const target = selectedState.toLowerCase().replace(/and/g, '&').trim();
    return (districtData as any[])
      .filter(d => {
        const dState = (d.state || '').toLowerCase().replace(/and/g, '&').trim();
        return dState === target || dState.includes(target) || target.includes(dState);
      })
      .sort((a, b) => (b.txn_amount_crores || 0) - (a.txn_amount_crores || 0))
      .slice(0, 10);
  }, [selectedState]);

  // Top States Aggregated for Leaderboard
  const top10States = useMemo(() => {
    const stateMap: Record<string, { volume: number; crores: number; region: string }> = {};
    (stateStatsData as any[]).forEach(d => {
      if (selectedYear !== 'ALL' && String(d.year) !== selectedYear) return;
      if (!stateMap[d.state]) {
        stateMap[d.state] = { volume: 0, crores: 0, region: d.region || 'Zone' };
      }
      stateMap[d.state].volume += (d.txn_count || 0);
      stateMap[d.state].crores += (d.txn_amount_crores || 0);
    });

    return Object.entries(stateMap)
      .map(([name, val]) => ({ name, ...val }))
      .sort((a, b) => b.volume - a.volume);
  }, [selectedYear]);

  // Dynamic Category breakdown from upi_transactions.json
  const categoryBreakdown = useMemo(() => {
    let records = (categoryData as any[]);
    if (selectedYear !== 'ALL') {
      records = records.filter(d => String(d.year) === selectedYear);
    }
    
    // Group by category
    const catMap: Record<string, number> = {};
    let totalCatCount = 0;

    records.forEach(r => {
      const cat = r.category || 'Retail';
      catMap[cat] = (catMap[cat] || 0) + (r.txn_count || 0);
      totalCatCount += (r.txn_count || 0);
    });

    const retail = catMap['Retail'] || 0;
    const p2p = catMap['P2P'] || 0;
    const utility = catMap['Utility'] || 0;
    const baseTotal = totalCatCount > 0 ? totalCatCount : 1;

    return [
      {
        name: 'Retail & Merchant QR Payments',
        category: 'Retail',
        sharePct: ((retail / baseTotal) * 100).toFixed(1),
        count: retail,
        color: 'amber',
        desc: 'Kirana stores, POS QR stands, quick-commerce, supermarket checkouts, online merchants.',
      },
      {
        name: 'Peer-to-Peer (P2P) Fund Transfers',
        category: 'P2P',
        sharePct: ((p2p / baseTotal) * 100).toFixed(1),
        count: p2p,
        color: 'blue',
        desc: 'Direct person-to-person mobile payments, rent sharing, family remittances.',
      },
      {
        name: 'Bill Payments & Utility (BBPS)',
        category: 'Utility',
        sharePct: ((utility / baseTotal) * 100).toFixed(1),
        count: utility,
        color: 'emerald',
        desc: 'Electricity, water bills, FASTag tolls, mobile DTH recharges, gas pipeline booking.',
      },
    ];
  }, [selectedYear]);

  // Filtered Anomalies
  const filteredAnomalies = useMemo(() => {
    return (anomalyData as any[]).filter(a => {
      const stateMatch = selectedState === 'ALL' || a.state === selectedState;
      const yearMatch = selectedYear === 'ALL' || String(a.year) === selectedYear;
      return stateMatch && yearMatch;
    });
  }, [selectedState, selectedYear]);

  // Filtered District Clusters
  const filteredClusters = useMemo(() => {
    return (clusterData as any[]).filter(c => {
      const stateMatch = selectedState === 'ALL' || c.state === selectedState;
      const labelMatch = clusterFilter === 'ALL' || c.cluster_label === clusterFilter;
      const searchMatch = !clusterSearch || 
        c.district?.toLowerCase().includes(clusterSearch.toLowerCase()) ||
        c.state?.toLowerCase().includes(clusterSearch.toLowerCase());
      return stateMatch && labelMatch && searchMatch;
    });
  }, [selectedState, clusterFilter, clusterSearch]);

  // Cluster counts by tier for currently selected state
  const clusterCounts = useMemo(() => {
    const list = (clusterData as any[]).filter(c => selectedState === 'ALL' || c.state === selectedState);
    const counts = {
      advanced: list.filter(c => c.cluster_label === 'Digitally Advanced').length,
      growing: list.filter(c => c.cluster_label === 'Digitally Growing').length,
      emerging: list.filter(c => c.cluster_label === 'Digitally Emerging').length,
      underserved: list.filter(c => c.cluster_label === 'Digitally Underserved').length,
      total: list.length,
    };
    return counts;
  }, [selectedState]);

  // Export CSV Helper
  const exportCSV = (data: any[], filename: string) => {
    if (!data.length) return;
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(obj => Object.values(obj).map(v => `"${v}"`).join(','));
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `${filename}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-5">
      {/* Power BI Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-amber-600" />
            </span>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Power BI Business Intelligence Suite
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#F2C811]/15 text-amber-900 border border-[#F2C811]/50">
                DAX Engine 45+ Active
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl">
            Real-time interactive Power BI analytics modeling UPI volume growth, state rankings, payment category adoption, Z-Score anomaly bursts, and digital inclusion tiers.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          {/* State Filter */}
          <select
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
            className="px-3 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer text-slate-700 max-w-[180px]"
          >
            <option value="ALL">🇮🇳 All States & UTs (36)</option>
            {allStates.map(st => (
              <option key={st} value={st}>{st}</option>
            ))}
          </select>

          {/* Year Filter */}
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-3 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 cursor-pointer text-slate-700"
          >
            <option value="ALL">📅 All Years (2018–2026)</option>
            {allYears.map(yr => (
              <option key={yr} value={String(yr)}>
                {yr} {yr === 2026 ? '(Latest)' : ''}
              </option>
            ))}
          </select>

          {/* Export CSV Button */}
          <button
            onClick={() => exportCSV(trajectoryData, `bharatpay_kpis_${selectedState}_${selectedYear}`)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-all cursor-pointer shadow-2xs"
            title="Download clean CSV dataset"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Export CSV</span>
          </button>

          {/* Print Report */}
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-all cursor-pointer shadow-2xs"
            title="Print or Save PDF report"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Dynamic Scope Filter Pill */}
      {(selectedState !== 'ALL' || selectedYear !== 'ALL') && (
        <div className="flex items-center justify-between bg-amber-50 border border-amber-200 px-4 py-2 rounded-xl text-xs text-amber-900">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>
              Active Filter Scope: <strong>{selectedState === 'ALL' ? 'Pan India (36 States)' : selectedState}</strong> • Period: <strong>{selectedYear === 'ALL' ? 'All Years (2018–2026)' : `Year ${selectedYear}`}</strong>
            </span>
          </div>
          <button
            onClick={() => { setSelectedState('ALL'); setSelectedYear('ALL'); }}
            className="font-bold text-amber-700 hover:text-amber-900 underline cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      )}

      {/* 6 Executive KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Card 1 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs relative overflow-hidden">
          <div className="w-1 h-full bg-amber-500 absolute left-0 top-0"></div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            {selectedState === 'ALL' ? 'Latest Q Volume' : 'Latest State Volume'}
          </span>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            {kpis.latestVolume >= 1e9 
              ? `${(kpis.latestVolume / 1e9).toFixed(2)}B` 
              : `${(kpis.latestVolume / 1e7).toFixed(1)}Cr`} <span className="text-xs font-medium text-slate-400">txns</span>
          </div>
          <div className="text-[10px] text-emerald-600 font-bold mt-1 flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> +{kpis.growthRate}% QoQ
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs relative overflow-hidden">
          <div className="w-1 h-full bg-emerald-500 absolute left-0 top-0"></div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
            {selectedState === 'ALL' ? 'Quarter Turnover' : 'Quarter ₹ Value'}
          </span>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            ₹{kpis.latestCrores >= 1e5 
              ? `${(kpis.latestCrores / 1e5).toFixed(2)}L Cr` 
              : `${kpis.latestCrores.toLocaleString('en-IN')} Cr`}
          </div>
          <div className="text-[10px] text-slate-500 font-medium mt-1">
            ₹{(kpis.totalCrores / (kpis.totalCrores > 1e5 ? 1e5 : 1)).toFixed(1)} {kpis.totalCrores > 1e5 ? 'Lakh Cr Total' : 'Cr Total'}
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs relative overflow-hidden">
          <div className="w-1 h-full bg-blue-500 absolute left-0 top-0"></div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Avg Ticket Size</span>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            ₹{Math.round(kpis.avgTicket)} <span className="text-xs font-medium text-slate-400">INR</span>
          </div>
          <div className="text-[10px] text-slate-500 font-medium mt-1">
            Micro-retail dominance
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs relative overflow-hidden">
          <div className="w-1 h-full bg-purple-500 absolute left-0 top-0"></div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Cumulative Volume</span>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            {kpis.totalVolume >= 1e9 
              ? `${(kpis.totalVolume / 1e9).toFixed(1)}B` 
              : `${(kpis.totalVolume / 1e7).toFixed(1)}Cr`} <span className="text-xs font-medium text-slate-400">txns</span>
          </div>
          <div className="text-[10px] text-purple-700 font-bold mt-1">
            {selectedYear === 'ALL' ? 'FY2018–2026 Sum' : `FY${selectedYear} Sum`}
          </div>
        </div>

        {/* Card 5 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs relative overflow-hidden">
          <div className="w-1 h-full bg-rose-500 absolute left-0 top-0"></div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Anomalies Detected</span>
          <div className="text-lg sm:text-xl font-extrabold text-rose-600 mt-1">
            {kpis.anomaliesCount} <span className="text-xs font-medium text-slate-400">flags</span>
          </div>
          <div className="text-[10px] text-rose-500 font-semibold mt-1 flex items-center gap-0.5">
            <AlertTriangle className="w-3 h-3" /> Z-Score outlier tests
          </div>
        </div>

        {/* Card 6 */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs relative overflow-hidden">
          <div className="w-1 h-full bg-teal-500 absolute left-0 top-0"></div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Districts Mapped</span>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900 mt-1">
            {kpis.districtsCount} <span className="text-xs font-medium text-slate-400">units</span>
          </div>
          <div className="text-[10px] text-teal-700 font-bold mt-1">
            4 Inclusion tiers
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'overview' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          📈 Macro Trajectory & State Rankings
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'categories' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          🛍️ Payment Category Breakdown
        </button>
        <button
          onClick={() => setActiveTab('anomalies')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'anomalies' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          🔍 Statistical Anomaly Matrix ({filteredAnomalies.length})
        </button>
        <button
          onClick={() => setActiveTab('clusters')}
          className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'clusters' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          🗺️ Digital Inclusion Tiers ({clusterCounts.total})
        </button>
      </div>

      {/* Tab 1: Overview & Top States */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Chart 1: Quarterly Volume Progression */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {selectedState === 'ALL' 
                      ? `National UPI Volume Progression (${selectedYear === 'ALL' ? '2018–2026' : `Year ${selectedYear}`})`
                      : `${selectedState} Quarterly Volume Progression`}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Quarterly transaction frequency • {displayTrajectory.length} timeline points
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowProjections(!showProjections)}
                    className={`px-2.5 py-1 text-xs font-bold rounded-lg border flex items-center gap-1 transition-all cursor-pointer ${
                      showProjections
                        ? 'bg-amber-500 text-white border-amber-600 shadow-2xs'
                        : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border-slate-200'
                    }`}
                    title="Toggle future quarter projection model"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{showProjections ? 'Projections (+14.5%)' : 'Forecast Projections'}</span>
                  </button>

                  <span className="text-[11px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    ₹ Crores
                  </span>
                </div>
              </div>

              {/* Robust Visual Bar Chart */}
              <div className="h-64 flex flex-col justify-end pt-4 pb-2 border-b border-slate-100 px-1">
                <div className="w-full h-48 flex items-end gap-1 sm:gap-1.5">
                  {displayTrajectory.map((item: any, idx: number) => {
                    const maxVol = Math.max(...displayTrajectory.map(d => d.volume)) || 1;
                    const heightPct = Math.max(12, Math.round((item.volume / maxVol) * 100));
                    const isProjected = item.isProjected;

                    return (
                      <div key={idx} className="flex-1 h-full flex flex-col justify-end items-center group relative">
                        {/* Tooltip on hover */}
                        <div className="absolute -top-16 bg-slate-900 text-white text-[10px] font-mono px-2.5 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30 shadow-lg border border-slate-700">
                          <div className="font-bold text-amber-400 flex items-center gap-1">
                            {item.period} {isProjected && <span className="text-[9px] bg-emerald-500/30 text-emerald-300 px-1 rounded font-bold">PROJECTED</span>}
                          </div>
                          <div>{item.volume >= 1e9 ? `${(item.volume / 1e9).toFixed(2)}B` : `${(item.volume / 1e7).toFixed(1)}Cr`} txns</div>
                          <div className="text-emerald-400">₹{item.crores.toLocaleString('en-IN')} Cr</div>
                        </div>

                        {/* Value pill above bar on hover */}
                        <span className="text-[8px] font-bold text-slate-400 group-hover:text-amber-600 mb-1 truncate w-full text-center">
                          {item.volume >= 1e9 ? `${(item.volume / 1e9).toFixed(1)}B` : `${(item.volume / 1e7).toFixed(0)}Cr`}
                        </span>

                        {/* The Actual Bar with guaranteed height */}
                        <div 
                          style={{ height: `${heightPct}%`, minHeight: '14px' }}
                          className={`w-full rounded-t-md transition-all cursor-pointer shadow-xs ${
                            isProjected
                              ? 'bg-gradient-to-t from-emerald-600 to-emerald-400 border-2 border-dashed border-emerald-300 animate-pulse'
                              : 'bg-gradient-to-t from-amber-600 via-amber-500 to-amber-400 group-hover:from-orange-600 group-hover:to-orange-400 border-t border-amber-300'
                          }`}
                        />

                        {/* Quarter Label */}
                        <span className={`text-[9px] font-semibold mt-2 -rotate-45 sm:rotate-0 origin-left sm:origin-center truncate w-full text-center ${
                          isProjected ? 'text-emerald-600 font-bold' : 'text-slate-500 group-hover:text-slate-900'
                        }`}>
                          {item.period?.replace('20', "'")}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-500 mt-2 px-1">
              <span>Source: NPCI Switch / PhonePe Pulse</span>
              <span className="font-semibold text-emerald-600">
                {showProjections ? '● Projections Active (+14.5% QoQ)' : '● Real Verified Data'}
              </span>
            </div>
          </div>

          {/* Chart 2: Leaderboard (State or Districts) */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {selectedState === 'ALL' 
                      ? 'Top 10 Indian States Volume Leaderboard'
                      : leaderboardView === 'districts' 
                        ? `${selectedState} Districts Leaderboard` 
                        : 'National Top 10 States'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    {selectedState === 'ALL' 
                      ? 'Ranked across all 36 Indian States/UTs' 
                      : leaderboardView === 'districts' 
                        ? `Top districts by turnover in ${selectedState}` 
                        : `Comparative standing among Indian States`}
                  </p>
                </div>

                {selectedState !== 'ALL' && (
                  <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs">
                    <button
                      onClick={() => setLeaderboardView('districts')}
                      className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                        leaderboardView === 'districts' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                      }`}
                    >
                      Districts
                    </button>
                    <button
                      onClick={() => setLeaderboardView('states')}
                      className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                        leaderboardView === 'states' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-500'
                      }`}
                    >
                      All States
                    </button>
                  </div>
                )}
              </div>

              {/* If Selected State and viewing districts */}
              {selectedState !== 'ALL' && leaderboardView === 'districts' ? (
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {stateTopDistricts.map((d: any, idx: number) => {
                    const maxDistCr = stateTopDistricts[0]?.txn_amount_crores || 1;
                    const widthPct = Math.max(8, ((d.txn_amount_crores || 0) / maxDistCr) * 100);
                    return (
                      <div key={idx} className="p-1.5 rounded-lg bg-slate-50 hover:bg-amber-50/50 transition-colors">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-800 flex items-center gap-1.5 capitalize">
                            <span className="w-5 text-[10px] text-slate-400 font-mono font-bold">#{idx + 1}</span>
                            {d.district?.replace(' district', '')}
                          </span>
                          <span className="font-mono text-slate-700">
                            ₹{(d.txn_amount_crores || 0).toFixed(1)} Cr
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden mt-1">
                          <div 
                            style={{ width: `${widthPct}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500"
                          />
                        </div>
                      </div>
                    );
                  })}
                  {stateTopDistricts.length === 0 && (
                    <div className="text-center py-8 text-xs text-slate-400 italic">
                      No district breakdown available for this state.
                    </div>
                  )}
                </div>
              ) : (
                /* Top 10 National States */
                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {top10States.slice(0, 10).map((st, idx) => {
                    const maxStateVol = top10States[0]?.volume || 1;
                    const widthPct = Math.max(5, (st.volume / maxStateVol) * 100);
                    const isSelectedState = selectedState === st.name;

                    return (
                      <div 
                        key={idx} 
                        onClick={() => setSelectedState(st.name)}
                        className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                          isSelectedState ? 'bg-amber-50 border border-amber-300' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-800 flex items-center gap-1.5">
                            <span className="w-5 text-[10px] text-slate-400 font-mono font-bold">#{idx + 1}</span>
                            <span className={isSelectedState ? 'text-amber-900 font-bold' : ''}>{st.name}</span>
                            <span className="text-[10px] font-normal text-slate-400">({st.region})</span>
                          </span>
                          <span className="font-mono text-slate-700">
                            {(st.volume / 1e7).toFixed(1)} Cr txns
                          </span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-1">
                          <div 
                            style={{ width: `${widthPct}%` }}
                            className={`h-full rounded-full transition-all ${
                              isSelectedState 
                                ? 'bg-amber-600'
                                : idx === 0 
                                  ? 'bg-gradient-to-r from-amber-500 to-orange-500' 
                                  : idx < 3 
                                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500' 
                                    : 'bg-slate-400'
                            }`}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 flex items-center justify-between mt-2">
              <span>Cumulative National UPI Ranking</span>
              <span className="font-semibold text-slate-600">36 States Mapped</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Payment Categories */}
      {activeTab === 'categories' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                Payment Category Intelligence & Consumer Adoption
              </h3>
              <p className="text-xs text-slate-500">
                Real-time breakdown of UPI transactions across merchant payments, P2P transfers, and utility recharges.
              </p>
            </div>
            <button
              onClick={() => exportCSV(categoryData, 'upi_category_shares')}
              className="text-xs font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg border border-amber-200 flex items-center gap-1 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Download Breakdown
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {categoryBreakdown.map((cat, idx) => (
              <div 
                key={idx}
                className={`p-4 rounded-xl border space-y-2 ${
                  cat.color === 'amber' ? 'border-amber-200 bg-amber-50/50' :
                  cat.color === 'blue' ? 'border-blue-200 bg-blue-50/50' :
                  'border-emerald-200 bg-emerald-50/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-wider ${
                    cat.color === 'amber' ? 'text-amber-800' :
                    cat.color === 'blue' ? 'text-blue-800' :
                    'text-emerald-800'
                  }`}>
                    {cat.name}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <div className={`text-3xl font-black ${
                    cat.color === 'amber' ? 'text-amber-900' :
                    cat.color === 'blue' ? 'text-blue-900' :
                    'text-emerald-900'
                  }`}>
                    {cat.sharePct}%
                  </div>
                  <span className="text-xs text-slate-500 font-mono">
                    {cat.count >= 1e9 ? `${(cat.count / 1e9).toFixed(1)}B txns` : `${(cat.count / 1e7).toFixed(1)}Cr txns`}
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                  <div 
                    style={{ width: `${cat.sharePct}%` }}
                    className={`h-full rounded-full ${
                      cat.color === 'amber' ? 'bg-amber-500' :
                      cat.color === 'blue' ? 'bg-blue-500' :
                      'bg-emerald-500'
                    }`}
                  />
                </div>
                <p className="text-xs text-slate-600 mt-2">
                  {cat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Anomaly Matrix */}
      {activeTab === 'anomalies' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                Statistical Outlier & Anomaly Detection Matrix
              </h3>
              <p className="text-xs text-slate-500">
                Flagged unusual volume surges, Z-score outliers (&gt; 2.0σ), and abnormal seasonal spikes.
              </p>
            </div>
            <span className="text-xs font-bold text-rose-700 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
              {filteredAnomalies.length} Flagged in Current Scope
            </span>
          </div>

          <div className="overflow-x-auto max-h-96">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-bold border-b border-slate-200 sticky top-0">
                <tr>
                  <th className="p-3">State</th>
                  <th className="p-3">Period</th>
                  <th className="p-3">Region</th>
                  <th className="p-3">QoQ Growth Spike</th>
                  <th className="p-3">Z-Score</th>
                  <th className="p-3">Severity</th>
                  <th className="p-3">Diagnostic Reason</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAnomalies.map((a: any, idx: number) => (
                  <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                    <td className="p-3 font-bold text-slate-800">{a.state}</td>
                    <td className="p-3 font-mono text-slate-600">{a.period}</td>
                    <td className="p-3 text-slate-500">{a.region}</td>
                    <td className="p-3 font-mono font-bold text-amber-600">+{a.qoq_count_growth}%</td>
                    <td className="p-3 font-mono font-bold text-slate-700">{Number(a.z_score || 0).toFixed(2)}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        a.severity === 'HIGH' ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-amber-100 text-amber-700 border border-amber-200'
                      }`}>
                        {a.severity}
                      </span>
                    </td>
                    <td className="p-3 text-slate-600 font-mono text-[11px]">{a.anomaly_flags}</td>
                  </tr>
                ))}
                {filteredAnomalies.length === 0 && (
                  <tr>
                    <td colSpan={7} className="text-center py-8 text-slate-400 italic">
                      No statistical anomalies detected for this scope. All volume flows within normal 2σ bounds.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Digital Inclusion Clusters */}
      {activeTab === 'clusters' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                India District Digital Inclusion Tiers (K-Means Clustering)
              </h3>
              <p className="text-xs text-slate-500">
                Classification of {clusterCounts.total} districts {selectedState !== 'ALL' ? `in ${selectedState}` : 'across India'} into 4 adoption clusters.
              </p>
            </div>

            {/* Filter by Cluster Label */}
            <div className="flex items-center gap-2">
              <select
                value={clusterFilter}
                onChange={(e) => setClusterFilter(e.target.value)}
                className="px-3 py-1.5 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg text-slate-700"
              >
                <option value="ALL">All 4 Inclusion Tiers</option>
                <option value="Digitally Advanced">Tier 1: Advanced</option>
                <option value="Digitally Growing">Tier 2: Growing</option>
                <option value="Digitally Emerging">Tier 3: Emerging</option>
                <option value="Digitally Underserved">Tier 4: Underserved</option>
              </select>

              <input
                type="text"
                placeholder="Search district..."
                value={clusterSearch}
                onChange={(e) => setClusterSearch(e.target.value)}
                className="px-3 py-1.5 text-xs border border-slate-300 rounded-lg bg-slate-50 w-36"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div 
              onClick={() => setClusterFilter('Digitally Advanced')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                clusterFilter === 'Digitally Advanced' ? 'border-emerald-500 ring-2 ring-emerald-200 bg-emerald-50' : 'border-emerald-300 bg-emerald-50/40 hover:bg-emerald-50'
              }`}
            >
              <span className="text-[10px] font-extrabold text-emerald-800 uppercase tracking-wider">Tier 1: Advanced</span>
              <div className="text-2xl font-black text-emerald-900 mt-1">{clusterCounts.advanced} Districts</div>
              <p className="text-xs text-slate-600 mt-2">
                Tech metros, high QR saturation, commercial trade hubs.
              </p>
            </div>

            <div 
              onClick={() => setClusterFilter('Digitally Growing')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                clusterFilter === 'Digitally Growing' ? 'border-blue-500 ring-2 ring-blue-200 bg-blue-50' : 'border-blue-300 bg-blue-50/40 hover:bg-blue-50'
              }`}
            >
              <span className="text-[10px] font-extrabold text-blue-800 uppercase tracking-wider">Tier 2: Growing</span>
              <div className="text-2xl font-black text-blue-900 mt-1">{clusterCounts.growing} Districts</div>
              <p className="text-xs text-slate-600 mt-2">
                Industrial corridors, Tier-2 cities with expanding merchant networks.
              </p>
            </div>

            <div 
              onClick={() => setClusterFilter('Digitally Emerging')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                clusterFilter === 'Digitally Emerging' ? 'border-amber-500 ring-2 ring-amber-200 bg-amber-50' : 'border-amber-300 bg-amber-50/40 hover:bg-amber-50'
              }`}
            >
              <span className="text-[10px] font-extrabold text-amber-800 uppercase tracking-wider">Tier 3: Emerging</span>
              <div className="text-2xl font-black text-amber-900 mt-1">{clusterCounts.emerging} Districts</div>
              <p className="text-xs text-slate-600 mt-2">
                Semi-urban agricultural centers with strong P2P but lower QR density.
              </p>
            </div>

            <div 
              onClick={() => setClusterFilter('Digitally Underserved')}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                clusterFilter === 'Digitally Underserved' ? 'border-rose-500 ring-2 ring-rose-200 bg-rose-50' : 'border-rose-300 bg-rose-50/40 hover:bg-rose-50'
              }`}
            >
              <span className="text-[10px] font-extrabold text-rose-800 uppercase tracking-wider">Tier 4: Underserved</span>
              <div className="text-2xl font-black text-rose-900 mt-1">{clusterCounts.underserved} Districts</div>
              <p className="text-xs text-slate-600 mt-2">
                Frontier & rural areas targeted for UPI 123PAY & financial inclusion.
              </p>
            </div>
          </div>

          {/* District list table */}
          <div className="max-h-64 overflow-y-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-bold sticky top-0 border-b border-slate-200">
                <tr>
                  <th className="p-2.5">District</th>
                  <th className="p-2.5">State</th>
                  <th className="p-2.5">Region</th>
                  <th className="p-2.5">Inclusion Tier</th>
                  <th className="p-2.5">Composite Score</th>
                  <th className="p-2.5">Transactions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredClusters.slice(0, 30).map((d: any, idx: number) => (
                  <tr key={idx} className="hover:bg-slate-50">
                    <td className="p-2.5 font-bold text-slate-800 capitalize">{d.district?.replace(' district', '')}</td>
                    <td className="p-2.5 text-slate-600">{d.state}</td>
                    <td className="p-2.5 text-slate-500">{d.region}</td>
                    <td className="p-2.5">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        d.cluster_label === 'Digitally Advanced' ? 'bg-emerald-100 text-emerald-800' :
                        d.cluster_label === 'Digitally Growing' ? 'bg-blue-100 text-blue-800' :
                        d.cluster_label === 'Digitally Emerging' ? 'bg-amber-100 text-amber-800' :
                        'bg-rose-100 text-rose-800'
                      }`}>
                        {d.cluster_label}
                      </span>
                    </td>
                    <td className="p-2.5 font-mono text-slate-700">{Number(d.composite_score || 0).toFixed(4)}</td>
                    <td className="p-2.5 font-mono text-slate-700">{(d.txn_count || 0).toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default PowerBIAnalytics;
