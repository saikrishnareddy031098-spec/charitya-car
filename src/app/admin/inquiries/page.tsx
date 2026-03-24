'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Inquiry } from '@/lib/types';

export default function Inquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  useEffect(() => {
    supabase.from('inquiries').select('*, cars(make, model, year)').order('created_at', { ascending: false })
      .then(({ data }) => setInquiries((data as Inquiry[]) || []));
  }, []);

  const markRead = async (id: string) => {
    await supabase.from('inquiries').update({ read: true }).eq('id', id);
    setInquiries(inquiries.map(i => i.id === id ? { ...i, read: true } : i));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-4xl mx-auto px-4">
        <a href="/admin/dashboard" className="text-sm text-blue-600 hover:underline mb-6 block">← Back to Dashboard</a>
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Customer Inquiries</h1>
        <div className="flex flex-col gap-4">
          {inquiries.map(inq => (
            <div key={inq.id} className={`bg-white rounded-2xl border p-5 ${!inq.read ? 'border-blue-200 shadow-sm' : 'border-gray-100'}`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="font-semibold text-gray-900">{inq.name}
                    {!inq.read && <span className="ml-2 bg-blue-100 text-blue-700 text-xs px-2 py-0.5 rounded-full">New</span>}
                  </p>
                  <p className="text-sm text-gray-500">{inq.email} {inq.phone && `· ${inq.phone}`}</p>
                  {inq.cars && (
                    <p className="text-xs text-blue-600 mt-1">Re: {inq.cars.year} {inq.cars.make} {inq.cars.model}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">{new Date(inq.created_at).toLocaleDateString()}</p>
                  {!inq.read && (
                    <button onClick={() => markRead(inq.id)} className="text-xs text-blue-600 hover:underline mt-1">Mark read</button>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-700 mt-3 leading-relaxed">{inq.message}</p>
            </div>
          ))}
          {inquiries.length === 0 && <p className="text-center text-gray-400 py-10">No inquiries yet.</p>}
        </div>
      </div>
    </div>
  );
}
