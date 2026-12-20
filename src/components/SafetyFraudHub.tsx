import React, { useState } from 'react';
import { 
  ShieldAlert, 
  PhoneCall, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  ExternalLink, 
  QrCode, 
  Smartphone, 
  Lock, 
  FileWarning, 
  HelpCircle,
  Building2,
  Info
} from 'lucide-react';

export const SafetyFraudHub: React.FC = () => {
  const [selectedScam, setSelectedScam] = useState<number>(0);

  const fraudPatterns = [
    {
      title: '1. QR Code "Scan to Receive Money" Fraud',
      tag: 'High Risk (Micro-Merchants)',
      icon: <QrCode className="w-5 h-5 text-rose-500" />,
      scenario: 'A buyer on OLX/Marketplace asks to buy your product and sends a QR code stating: "Scan this QR code to receive the advance payment of ₹5,000 in your account."',
      reality: 'Scanning any QR code and entering your UPI PIN always DEBITS (deducts) money from your account. You NEVER need to enter a UPI PIN to receive money.',
      prevention: 'Never scan a QR code or enter your PIN for receiving money. Money transfers to your VPA/mobile number directly without your PIN authorization.'
    },
    {
      title: '2. Fake UPI Payment Screenshot Generators',
      tag: 'Critical (Kirana Stores)',
      icon: <Smartphone className="w-5 h-5 text-amber-500" />,
      scenario: 'A customer walks into a retail store, shows a realistic transaction screen on a modified APK showing "Payment of ₹1,450 to Shop Successful" with animation and green checkmark.',
      reality: 'The customer used a clone app (e.g. Spoof Paytm / Fake GPay). No actual funds were transmitted through NPCI switch.',
      prevention: 'Always verify payment via SMS notification from your bank or listen for the voice confirmation from your soundbox (Paytm/PhonePe Soundbox) before handing over goods.'
    },
    {
      title: '3. Remote Screen-Sharing App Hijacking',
      tag: 'Severe (Senior Citizens)',
      icon: <Lock className="w-5 h-5 text-red-600" />,
      scenario: 'A caller claiming to be from customer support asks you to download "QuickSupport", "AnyDesk", or "RustDesk" to resolve a pending refund or KYC issue.',
      reality: 'These apps broadcast your screen to the attacker. As soon as you open your UPI app, the attacker records your screen, captures your OTP, and drains your account.',
      prevention: 'Never install third-party screen sharing applications upon instruction from any caller. Banks and NPCI never ask you to install diagnostic tools.'
    },
    {
      title: '4. Fake Customer Care Numbers on Google Maps',
      tag: 'Medium (E-Commerce Buyers)',
      icon: <FileWarning className="w-5 h-5 text-purple-600" />,
      scenario: 'You search for "Customer Care Number for Refund" on Google Search or Google Maps, call the listed number, and the responder asks for debit card details or payment links.',
      reality: 'Fraudsters edit Google Maps business listings to replace legitimate helpline numbers with their private scam cell numbers.',
      prevention: 'Only access helpline contact information from the official banking app or the verified merchant website (ending in official domain like .bank.in or .gov.in).'
    }
  ];

  return (
    <div className="space-y-5">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-rose-600" />
            </span>
            <div className="flex items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                NPCI Cyber Fraud Prevention & Citizen Security Hub
              </h1>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-800 border border-rose-300">
                Helpline 1930
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-1 max-w-3xl">
            National Cyber Crime Reporting Portal guidelines, common digital payment scam signatures, and emergency escalation channels.
          </p>
        </div>

        {/* Emergency Dial Badge */}
        <div className="flex items-center gap-3 bg-rose-50 border border-rose-200 p-2.5 rounded-xl">
          <div className="w-8 h-8 rounded-lg bg-rose-500 text-white flex items-center justify-center font-bold">
            <PhoneCall className="w-4 h-4 animate-bounce" />
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700">Cyber Crime Helpline</div>
            <div className="text-lg font-black text-rose-950 tracking-tight">Dial 1930 (Toll-Free)</div>
          </div>
        </div>
      </div>

      {/* Golden Rules of UPI Safety */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-emerald-600 rounded-2xl p-0.5 shadow-md">
        <div className="bg-white rounded-[15px] p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black uppercase tracking-widest text-amber-700 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-amber-600" />
              NPCI Golden Rule of Digital Payments
            </span>
            <span className="text-[10px] font-bold text-slate-400">Reserve Bank of India (RBI) Advisory</span>
          </div>
          <div className="text-lg sm:text-xl font-extrabold text-slate-900">
            "Your UPI PIN is ONLY needed for SENDING money. You NEVER need to enter your PIN to RECEIVE money."
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
            <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">Money received is credited directly into your linked bank account automatically without any PIN prompt.</span>
            </div>
            <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">Never approve "Collect Requests" from unknown VPAs claiming to send lottery winnings, job offers, or cashback.</span>
            </div>
            <div className="flex items-start gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-slate-700">Always check the verified green checkmark and beneficiary name displayed on screen before entering your 4/6-digit PIN.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Common Fraud Signatures Interactive Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Scam List */}
        <div className="space-y-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 px-1">
            4 Common UPI Fraud Signatures
          </h3>
          {fraudPatterns.map((scam, idx) => {
            const isSelected = selectedScam === idx;
            return (
              <button
                key={idx}
                onClick={() => setSelectedScam(idx)}
                className={`w-full text-left p-3.5 rounded-xl border transition-all text-xs space-y-1.5 cursor-pointer ${
                  isSelected 
                    ? 'bg-amber-50/80 border-amber-300 shadow-xs' 
                    : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {scam.icon}
                    <span className="font-bold text-slate-900">{scam.title}</span>
                  </div>
                </div>
                <span className="inline-block text-[10px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded border border-slate-200">
                  {scam.tag}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Scam Details */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-700">
              Threat Deep-Dive & Anatomy
            </span>
            <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">
              {fraudPatterns[selectedScam].title}
            </h2>
          </div>

          <div className="space-y-3 text-xs">
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-800 uppercase text-[10px] tracking-wider block mb-1">
                Typical Scam Scenario:
              </span>
              <p className="text-slate-700 leading-relaxed">
                "{fraudPatterns[selectedScam].scenario}"
              </p>
            </div>

            <div className="bg-rose-50/70 p-3.5 rounded-xl border border-rose-200">
              <span className="font-bold text-rose-800 uppercase text-[10px] tracking-wider block mb-1">
                The Trap & Technical Reality:
              </span>
              <p className="text-rose-950 leading-relaxed font-medium">
                {fraudPatterns[selectedScam].reality}
              </p>
            </div>

            <div className="bg-emerald-50/70 p-3.5 rounded-xl border border-emerald-200">
              <span className="font-bold text-emerald-800 uppercase text-[10px] tracking-wider block mb-1">
                Recommended Countermeasure:
              </span>
              <p className="text-emerald-950 leading-relaxed font-medium">
                {fraudPatterns[selectedScam].prevention}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* National Emergency Escalation Channels */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">Official Indian Emergency Cyber Redressal Channels</h3>
          <p className="text-xs text-slate-500">
            If you or someone you know has been defrauded, report immediately within the "Golden Hour" (first 2 hours) to freeze stolen funds in the scammer's bank account.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div className="p-3.5 rounded-xl border border-rose-200 bg-rose-50/40 space-y-1.5">
            <div className="font-bold text-rose-900 text-sm">Citizen Financial Helpline</div>
            <div className="text-lg font-black text-rose-600">1930</div>
            <p className="text-slate-600 text-[11px]">Immediate freeze of funds across Indian banking switch.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/40 space-y-1.5">
            <div className="font-bold text-blue-900 text-sm">National Cyber Crime Portal</div>
            <div className="font-mono text-xs text-blue-700 font-bold">cybercrime.gov.in</div>
            <p className="text-slate-600 text-[11px]">Official Ministry of Home Affairs (MHA) incident lodging.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/40 space-y-1.5">
            <div className="font-bold text-amber-900 text-sm">RBI Banking Ombudsman</div>
            <div className="font-mono text-xs text-amber-700 font-bold">cms.rbi.org.in / 14448</div>
            <p className="text-slate-600 text-[11px]">Escalation if bank fails to resolve within 30 calendar days.</p>
          </div>

          <div className="p-3.5 rounded-xl border border-emerald-200 bg-emerald-50/40 space-y-1.5">
            <div className="font-bold text-emerald-900 text-sm">Sanchar Saathi (Chakshu)</div>
            <div className="font-mono text-xs text-emerald-700 font-bold">sancharsaathi.gov.in</div>
            <p className="text-slate-600 text-[11px]">Department of Telecom portal to block fraud WhatsApp/SIM numbers.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
