// High Contrast, Large Font & Language Controls
'use client';
import { useState, useEffect } from 'react';
import { Eye, Type, Volume2 } from 'lucide-react';

export default function AccessibilityBar({ onLanguageChange, currentLang }) {
  const [highContrast, setHighContrast] = useState(false);
  const [largeFont, setLargeFont] = useState(false);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('dark', 'contrast-200');
      document.body.style.backgroundColor = '#000000';
      document.body.style.color = '#FFFF00';
    } else {
      document.documentElement.classList.remove('dark', 'contrast-200');
      document.body.style.backgroundColor = '';
      document.body.style.color = '';
    }
  }, [highContrast]);

  useEffect(() => {
    if (largeFont) {
      document.documentElement.style.fontSize = '20px';
    } else {
      document.documentElement.style.fontSize = '16px';
    }
  }, [largeFont]);

  return (
    <nav className="p-4 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4 border-b-4 border-yellow-400">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-black tracking-wide text-yellow-400">AccessIndia</h1>
      </div>
      
      <div className="flex items-center gap-3">
        {/* Language Selector */}
        <div className="flex items-center gap-1 bg-slate-800 p-1 rounded border border-slate-700">
          <Volume2 className="w-5 h-5 text-yellow-400" />
          <select 
            value={currentLang} 
            onChange={(e) => onLanguageChange(e.target.value)}
            className="bg-transparent text-white font-bold p-1 focus:outline-none"
          >
            <option value="en-IN" className="bg-slate-900">English</option>
            <option value="hi-IN" className="bg-slate-900">हिंदी (Hindi)</option>
            <option value="kn-IN" className="bg-slate-900">ಕನ್ನಡ (Kannada)</option>
            <option value="ta-IN" className="bg-slate-900">தமிழ் (Tamil)</option>
          </select>
        </div>

        {/* High Contrast Toggle */}
        <button 
          onClick={() => setHighContrast(!highContrast)}
          className="flex items-center gap-1 bg-yellow-400 text-black px-3 py-2 rounded font-bold hover:bg-yellow-300"
        >
          <Eye className="w-5 h-5" />
          {highContrast ? 'Standard Mode' : 'High Contrast'}
        </button>

        {/* Font Scaling Toggle */}
        <button 
          onClick={() => setLargeFont(!largeFont)}
          className="flex items-center gap-1 bg-blue-600 text-white px-3 py-2 rounded font-bold hover:bg-blue-500"
        >
          <Type className="w-5 h-5" />
          {largeFont ? 'A-' : 'A+ Font'}
        </button>
      </div>
    </nav>
  );
}