//Client-side Tesseract.js OCR component
'use client';
import { useState } from 'react';
import { createWorker } from 'tesseract.js';
import { Camera, Loader2, CheckCircle } from 'lucide-react';

export default function DocumentScanner({ onDataExtracted, speakMessage, lang }) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setLoading(true);
    setStatus('Reading document image...');
    speakMessage('Reading document image. Please wait.', lang);

    try {
      const worker = await createWorker('eng');
      const { data: { text } } = await worker.recognize(file);
      await worker.terminate();

      // Simple RegEx extraction logic
      const dobMatch = text.match(/\b\d{2}[\/\-]\d{2}[\/\-]\d{4}\b/);
      const nameMatch = text.match(/(?:Name|Full Name|NAME)[:\s]*([A-Za-z\s]+)/i);

      const extracted = {
        fullName: nameMatch ? nameMatch[1].trim() : '',
        dob: dobMatch ? dobMatch[0] : '',
        rawText: text,
      };

      onDataExtracted(extracted);
      setStatus('Document processed successfully!');
      speakMessage('Document processed successfully. Form fields have been filled.', lang);
    } catch (err) {
      console.error(err);
      setStatus('Failed to read document.');
      speakMessage('Could not read the document clearly. Please try again.', lang);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-slate-100 dark:bg-slate-900 border-2 border-dashed border-slate-400 rounded-lg text-center">
      <input 
        type="file" 
        accept="image/*" 
        capture="environment"
        onChange={handleFileUpload} 
        id="doc-upload" 
        className="hidden" 
      />
      <label 
        htmlFor="doc-upload" 
        className="cursor-pointer inline-flex flex-col items-center gap-2 p-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg"
      >
        {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : <Camera className="w-8 h-8" />}
        <span>{loading ? 'Processing Document...' : 'Snap or Upload ID Document'}</span>
      </label>
      {status && (
        <p className="mt-3 font-semibold text-slate-800 dark:text-yellow-400 flex items-center justify-center gap-1">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
          {status}
        </p>
      )}
    </div>
  );
}