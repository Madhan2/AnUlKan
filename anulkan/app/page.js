'use client';
import { useState } from 'react';
import AccessibilityBar from '@/components/AccessibilityBar';
import DocumentScanner from '@/components/DocumentScanner';
import { Volume2, HelpCircle, Send, User, Calendar, FileText, CheckCircle2 } from 'lucide-react';

// Plain Language Dictionary for Jargon Buster
const jargonMap = {

  "beneficiary": "The person or entity chosen to receive money, assets, or benefits from a plan, will, or insurance policy.",
  "policyholder": "The person who actually owns the insurance policy and is responsible for making the payments.",
  "premium": "The regular bill you pay every month or year to keep your insurance or service active.",
  "deductible": "The fixed amount of money you must pay yourself before your provider starts covering the costs.",
  "copay": "A small, fixed fee you pay on the spot every time you use a specific service, like visiting a doctor.",
  "claim": "An official request you send to a company asking them to pay for a covered service or damage.",
  "gracePeriod": "Extra time allowed to make a late payment before your service or coverage gets cancelled.",
  "indemnity": "A legal promise by a company to protect you from financial loss or pay you back for damages.",
  "lapse": "The sudden ending of your policy or service because payments were not made on time.",
  "outOfPocket": "Any expense you must pay using your own cash because your insurance or plan does not cover it.",
  "exclusion": "A specific item, condition, or situation that your policy or service explicitly refuses to pay for.",
  "rider": "An extra option or add-on clause that changes or adds benefits to an existing standard agreement.",
  "guarantor": "A person who legally promises to pay your bills if you are unable to pay them yourself.",
  "arrears": "Money that is overdue and should have been paid by an earlier date.",
  "tariff": "The official list of fixed rates or prices charged for a public utility or service.",
  "moratorium": "A temporary, legally authorized pause or delay in required payments or activities.",
  "standingOrder": "An instruction to your bank to automatically pay a fixed amount of money to someone regularly.",
  "directDebit": "An agreement allowing an organization to take varying amounts of money directly from your bank account.",
  "lien": "A legal right to keep possession of someone's property until they finish paying off their debt.",
  "annuity": "A financial plan that pays out a fixed stream of money to you every year, usually for retirement.",
  "endorsement": "An authorized change or amendment made to the original terms of a legal document.",
  "default": "Failing to fulfill a legal obligation, such as missing a loan payment deadline.",
  "disbursement": "The actual act of paying out money from a fund, account, or government budget.",
  "escrow": "A neutral third-party account where money is held safely until a deal is officially finished.",
  "coinsurance": "Your share of the costs of a service, calculated as a percentage after you pay the deductible.",
  "liability": "The legal responsibility you have for causing damage, injury, or owing money to someone else.",
  "remittance": "An amount of money sent as a payment for a service or a bill.",
  "statute": "A formal written law passed by a legislative body that dictates service rules.",
  "underwriting": "The process a company uses to assess your financial risk before deciding to offer you a service.",
  "ombudsman": "An independent official appointed to investigate and resolve consumer complaints about a service.",
  "amortization": "The process of spreading out a loan into regular, equal payments over a set period of time.",
  "collateral": "An asset or property you offer as a guarantee to secure a loan, which the lender can take if you fail to pay.",
  "principal": "The original amount of money you borrowed or invested, before any interest starts adding up.",
  "escrowAccount": "A special holding account managed by a third party where funds are kept safe until conditions are met.",
  "equity": "The actual value of an asset you own completely after subtracting any loans or debts owed on it.",
  "forbearance": "A temporary agreement where a lender allows you to pay less or pause payments due to financial hardship.",
  "powerOfAttorney": "A legal document that grants someone else the authority to make financial or medical decisions on your behalf.",
  "probate": "The official legal process used to prove that a will is valid and properly distribute a deceased person's property.",
  "refinancing": "Replacing an existing loan with a new one that usually has different terms, interest rates, or timelines.",
  "subsidy": "Financial assistance given by a government or organization to lower the price of a service or product for you.",
  "severance": "Money or benefits an employer provides to an employee when their employment is officially ended.",
  "vesting": "The period of time you must work for a company before you fully own their contributions to your retirement plan.",
  "appraisal": "An expert evaluation to determine the official current market value of a property or asset.",
  "deduction": "An expense you can subtract from your total income to lower the amount of tax you owe.",
  "grossIncome": "The total amount of money you earn before any taxes or other deductions are taken out.",
  "netIncome": "The actual amount of money you take home after all taxes and deductions have been subtracted.",
  "insolvency": "A state where a person or business can no longer pay their debts because they have run out of money.",
  "liquidation": "Selling off assets or property to convert them into quick cash, usually to pay off urgent debts.",
  "audit": "An official, detailed inspection of an individual's or organization's financial records.",
  "subrogation": "The right of an insurance company to legally pursue a third party that caused your damages to recover payouts."
};

export default function Home() {
  const [language, setLanguage] = useState('en-IN');
  const [usePlainLanguage, setUsePlainLanguage] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    documentType: 'General Welfare Application'
  });
  
  // Chatbot State
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: 'Hello! I am your AI assistant. How can I help you complete your application today?' }
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Web Speech API - Text to Speech helper
  const speakMessage = (text) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Handle Extracted OCR Data
  const handleDataExtracted = (extracted) => {
    setFormData((prev) => ({
      ...prev,
      fullName: extracted.fullName || prev.fullName,
      dob: extracted.dob || prev.dob,
    }));
  };

  // AI Chatbot Handler
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setIsChatLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg, language })
      });
      const data = await res.json();
      
      const botReply = data.reply || "I am here to assist you with filling out your form.";
      setChatMessages((prev) => [...prev, { sender: 'bot', text: botReply }]);
      speakMessage(botReply);
    } catch {
      setChatMessages((prev) => [...prev, { sender: 'bot', text: "Sorry, I am having trouble connecting. Please try again." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-black dark:text-yellow-300 pb-20">
      {/* 1. Global Accessibility Header */}
      <AccessibilityBar onLanguageChange={setLanguage} currentLang={language} />

      <div className="max-w-4xl mx-auto p-4 sm:p-6 space-y-8">
        
        {/* Title Header */}
        <header className="text-center space-y-2">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-yellow-400">
            AnUlKan: Accessible Digital Services for All
          </h2>
          <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
            Fill out forms effortlessly using voice assistance and automated document scanning, with the option to simplify complex legal terms for better understanding.
          </p>
        </header>

        {/* 2. Jargon Buster & Plain Language Bar */}
        <div className="p-4 bg-amber-100 dark:bg-amber-950 border-l-8 border-amber-500 rounded-r-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-amber-700 dark:text-yellow-400" />
            <span className="font-bold text-slate-900 dark:text-yellow-200">
              {usePlainLanguage ? "Plain Language Mode Active" : "Standard Legal Language"}
            </span>
          </div>
          <button
            onClick={() => setUsePlainLanguage(!usePlainLanguage)}
            className="px-4 py-2 bg-amber-600 text-white font-black rounded hover:bg-amber-700 transition"
          >
            {usePlainLanguage ? "Disable Jargon Buster" : "Simplify Words"}
          </button>
        </div>

        {/* 3. Snap-to-Form Client-Side OCR Scanner (Secret Weapon) */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-xl font-bold flex items-center gap-2 text-slate-800 dark:text-yellow-400">
            <FileText className="w-5 h-5" /> Step 1: Snap or Upload Identity Document
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Upload or take a photo of an official ID (such as a ration card or mark sheet). Our secure offline scanner will read your details automatically.
          </p>
          <DocumentScanner 
            onDataExtracted={handleDataExtracted} 
            speakMessage={speakMessage} 
            lang={language} 
          />
        </section>

        {/* 4. Auto-Filled Accessible Form */}
        <section className="bg-white dark:bg-slate-900 p-6 rounded-xl border-2 border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <h3 className="text-xl font-bold text-slate-800 dark:text-yellow-400">
            Step 2: Confirm Application Details
          </h3>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            
            {/* Full Name Field */}
            <div>
              <label className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-yellow-300 mb-1">
                <span className="flex items-center gap-1"><User className="w-4 h-4" /> Applicant Full Name</span>
                <button 
                  type="button" 
                  onClick={() => speakMessage(`Applicant Name is ${formData.fullName || 'empty'}`)}
                  className="text-blue-600 dark:text-yellow-400 hover:underline flex items-center gap-1 text-xs"
                >
                  <Volume2 className="w-4 h-4" /> Read Aloud
                </button>
              </label>
              <input 
                type="text"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Name will auto-fill from uploaded document"
                className="w-full p-3 border-2 border-slate-300 dark:border-yellow-400 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-yellow-300 rounded-lg font-semibold focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Date of Birth Field */}
            <div>
              <label className="flex items-center justify-between text-sm font-bold text-slate-700 dark:text-yellow-300 mb-1">
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Date of Birth</span>
                <button 
                  type="button" 
                  onClick={() => speakMessage(`Date of Birth is ${formData.dob || 'empty'}`)}
                  className="text-blue-600 dark:text-yellow-400 hover:underline flex items-center gap-1 text-xs"
                >
                  <Volume2 className="w-4 h-4" /> Read Aloud
                </button>
              </label>
              <input 
                type="text"
                value={formData.dob}
                onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                placeholder="DD/MM/YYYY"
                className="w-full p-3 border-2 border-slate-300 dark:border-yellow-400 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-yellow-300 rounded-lg font-semibold focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Application Category (With Jargon Buster) */}
            <div>
              <label className="block text-sm font-bold text-slate-700 dark:text-yellow-300 mb-1">
                Status Category: {usePlainLanguage ? jargonMap["beneficiary"] : "Registered Beneficiary"}
              </label>
              <input 
                type="text"
                readOnly
                value={usePlainLanguage ? "Primary person receiving support" : "Primary Beneficiary (Eligible)"}
                className="w-full p-3 border-2 border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-yellow-200 rounded-lg font-medium cursor-not-allowed"
              />
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              onClick={() => speakMessage("Application submitted successfully.")}
              className="w-full py-4 bg-emerald-600 dark:bg-yellow-400 text-white dark:text-black font-black text-lg rounded-lg hover:opacity-90 flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-6 h-6" /> Submit Application
            </button>
          </form>
        </section>

      </div>

      {/* 5. Floating AI Chatbot Widget */}
      <div className="fixed bottom-4 right-4 z-50">
        {!chatOpen ? (
          <button
            onClick={() => setChatOpen(true)}
            className="p-4 bg-blue-600 dark:bg-yellow-400 text-white dark:text-black rounded-full shadow-2xl font-bold flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <HelpCircle className="w-6 h-6" /> Need Help? Talk to AI
          </button>
        ) : (
          <div className="w-80 sm:w-96 bg-white dark:bg-slate-900 border-4 border-blue-600 dark:border-yellow-400 rounded-xl shadow-2xl overflow-hidden flex flex-col h-[480px]">
            {/* Chatbot Header */}
            <div className="bg-blue-600 dark:bg-yellow-400 p-3 text-white dark:text-black font-bold flex justify-between items-center">
              <span>Assistive Voice Chatbot</span>
              <button onClick={() => setChatOpen(false)} className="text-xl font-black">✕</button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-slate-50 dark:bg-black">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-lg max-w-[85%] text-sm font-medium ${
                    msg.sender === 'user'
                      ? 'bg-blue-600 text-white ml-auto'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-900 dark:text-yellow-300 mr-auto'
                  }`}
                >
                  {msg.text}
                </div>
              ))}
              {isChatLoading && <p className="text-xs text-slate-500 animate-pulse">Assistant is thinking...</p>}
            </div>

            {/* Chat Input Form */}
            <form onSubmit={handleSendMessage} className="p-2 border-t dark:border-slate-800 flex gap-1">
              <input 
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask something..."
                className="flex-1 p-2 border rounded bg-slate-50 dark:bg-slate-950 dark:text-white text-sm focus:outline-none"
              />
              <button type="submit" className="p-2 bg-blue-600 dark:bg-yellow-400 text-white dark:text-black rounded">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}