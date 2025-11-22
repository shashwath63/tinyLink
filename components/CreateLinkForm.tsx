'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Link as LinkIcon, AlertTriangle, CheckCircle, Copy } from 'lucide-react';

export default function CreateLinkForm() {
  const [url, setUrl] = useState('');
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, code }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Something went wrong');

      setUrl('');
      setCode('');
      setResult(data.shortUrl || data.slug || null);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result);
  };

  return (
    <div className="max-w-3xl mx-auto p-8 rounded-3xl shadow-2xl bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-400/10 backdrop-blur-xl border border-white/20">
      <form onSubmit={handleSubmit} className="space-y-6">
        <h2 className="text-3xl font-bold text-center bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          Create a Beautiful Short Link ✨
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
          <div className="sm:col-span-8">
            <label className="block font-semibold text-gray-800">Long URL</label>
            <div className="relative mt-2">

              <input
                type="url"
                required
                placeholder="Paste your long URL here…"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="form-input w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 placeholder:text-slate-400/70 hover:border-slate-400 focus:border-primary dark:border-navy-450 dark:hover:border-navy-400 dark:focus:border-accent"
              />
            </div>
          </div>

          <div className="sm:col-span-3">
            <label className="block font-semibold text-gray-800">Custom Alias</label>
            <div className="relative mt-2">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-purple-400 font-bold">/</span>
              <input
                type="text"
                placeholder="my-link"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="form-input w-full rounded-lg border border-slate-300 bg-transparent px-3 py-2 placeholder:text-slate-400/70 hover:border-slate-400 focus:border-primary dark:border-navy-450 dark:hover:border-navy-400 dark:focus:border-accent"
              />
            </div>
          </div>

          <div className="sm:col-span-1 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
                  className="btn bg-slate-150 font-medium text-slate-800 hover:bg-slate-200 focus:bg-slate-200 active:bg-slate-200/80 dark:bg-navy-500 dark:text-navy-50 dark:hover:bg-navy-450 dark:focus:bg-navy-450 dark:active:bg-navy-450/90"

            >
              {isLoading ? <Loader2 className="animate-spin h-6 w-6" /> : 'Go'}
            </button>
          </div>
        </div>

        {error && (
          <div className="flex items-center gap-3 bg-red-100 border border-red-300 text-red-700 p-4 rounded-2xl shadow-md">
            <AlertTriangle className="w-6 h-6" /> <span>{error}</span>
          </div>
        )}

        {result && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-green-100 border border-green-300 p-4 rounded-2xl shadow-md h-12">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <a href={result} className="font-semibold text-green-700      " target="_blank">{result}</a>
            </div>
            <button onClick={handleCopy} className="btn bg-slate-150 font-medium text-slate-800 hover:bg-slate-200 focus:bg-slate-200 active:bg-slate-200/80 dark:bg-navy-500 dark:text-navy-50 dark:hover:bg-navy-450 dark:focus:bg-navy-450 dark:active:bg-navy-450/90">
              <Copy className="w-4 h-4" /> Copy
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
