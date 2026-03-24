'use client';
import { useState } from 'react';

interface Props { carId: string; carTitle: string; }

export default function InquiryForm({ carId, carTitle }: Props) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  const submit = async () => {
    setStatus('loading');
    const res = await fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, car_id: carId }),
    });
    setStatus(res.ok ? 'success' : 'error');
  };

  if (status === 'success') return (
    <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
        <svg width="22" height="22" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      </div>
      <p className="text-green-800 font-bold text-lg">Message Sent!</p>
      <p className="text-sm text-green-600 mt-1">We&apos;ll get back to you shortly.</p>
    </div>
  );

  return (
    <div>
      <p className="text-xs text-gray-400 mb-3 truncate">{carTitle}</p>

      <div className="flex flex-col gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Full Name *</label>
          <input
            placeholder="Your name"
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            value={form.name}
            onChange={e => set('name', e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Email Address *</label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            value={form.email}
            onChange={e => set('email', e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Phone Number</label>
          <input
            placeholder="+91 98765 43210"
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent"
            value={form.phone}
            onChange={e => set('phone', e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-500 mb-1.5 block">Message *</label>
          <textarea
            rows={4}
            placeholder="I'm interested in this vehicle. Is it still available?"
            className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none"
            value={form.message}
            onChange={e => set('message', e.target.value)}
          />
        </div>

        <button
          onClick={submit}
          disabled={status === 'loading' || !form.name || !form.email || !form.message}
          className="bg-orange-500 hover:bg-orange-600 text-white rounded-xl py-3 text-sm font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin" width="14" height="14" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
              </svg>
              Sending...
            </span>
          ) : 'Send Enquiry'}
        </button>

        {status === 'error' && (
          <p className="text-xs text-red-500 text-center bg-red-50 border border-red-100 rounded-lg py-2">
            Something went wrong. Please try again.
          </p>
        )}

        <div className="flex items-center gap-2 justify-center pt-1">
          <svg width="12" height="12" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
          <p className="text-xs text-slate-400">Your details are safe with us</p>
        </div>
      </div>
    </div>
  );
}
