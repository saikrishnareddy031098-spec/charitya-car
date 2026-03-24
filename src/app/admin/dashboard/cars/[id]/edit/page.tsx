'use client';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter, useParams } from 'next/navigation';
import ImageUpload from '@/components/ImageUpload';

export default function EditCar() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [form, setForm] = useState<Record<string, unknown> | null>(null);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (!data.user) router.push('/admin');
    });
    supabase.from('cars').select('*').eq('id', id).single().then(({ data, error }) => {
      if (error || !data) router.push('/admin/dashboard');
      else { setForm(data); setLoading(false); }
    });
  }, [id, router]);

  const set = (k: string, v: unknown) => setForm(f => f ? ({ ...f, [k]: v }) : f);

  const save = async () => {
    if (!form) return;
    setSaving(true);
    const { make, model, year, price, mileage, fuel_type, transmission,
            color, description, youtube_id, images, sold } = form;
    const { error } = await supabase.from('cars').update({
      make, model, year, price, mileage, fuel_type, transmission,
      color, description, youtube_id, images, sold,
    }).eq('id', id);
    if (!error) router.push('/admin/dashboard');
    else { alert(String(error)); setSaving(false); }
  };

  if (loading) return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-400">
      Loading...
    </div>
  );

  if (!form) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-2xl mx-auto px-4">
        <a href="/admin/dashboard" className="text-sm text-blue-600 hover:underline mb-6 block">← Back</a>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Edit Car</h1>
            <button
              onClick={() => set('sold', !form.sold)}
              className={`text-xs px-3 py-1.5 rounded-full font-semibold transition-colors ${
                form.sold ? 'bg-red-100 text-red-700 hover:bg-red-200' : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {form.sold ? 'Mark as Available' : 'Mark as Sold'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[['make','Make'],['model','Model'],['color','Color']].map(([k, ph]) => (
              <input key={k} placeholder={ph}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={String(form[k] ?? '')} onChange={e => set(k, e.target.value)} />
            ))}
            {[['year','Year'],['price','Price ($)'],['mileage','Mileage (km)']].map(([k, ph]) => (
              <input key={k} type="number" placeholder={ph}
                className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={Number(form[k] ?? 0)} onChange={e => set(k, Number(e.target.value))} />
            ))}
            <select
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={String(form.fuel_type ?? '')} onChange={e => set('fuel_type', e.target.value)}>
              {['Petrol','Diesel','Electric','Hybrid'].map(v => <option key={v}>{v}</option>)}
            </select>
            <select
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={String(form.transmission ?? '')} onChange={e => set('transmission', e.target.value)}>
              {['Manual','Automatic'].map(v => <option key={v}>{v}</option>)}
            </select>
            <input
              placeholder="YouTube Video ID (e.g. dQw4w9WgXcQ)"
              className="col-span-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={String(form.youtube_id ?? '')} onChange={e => set('youtube_id', e.target.value)} />
            <textarea rows={4} placeholder="Description"
              className="col-span-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              value={String(form.description ?? '')} onChange={e => set('description', e.target.value)} />
          </div>

          <div className="mt-5">
            <label className="text-sm font-medium text-gray-700 block mb-2">Photos</label>
            <ImageUpload images={(form.images as string[]) || []} onChange={imgs => set('images', imgs)} />
          </div>

          <button onClick={save} disabled={saving || !form.make || !form.model}
            className="mt-6 w-full bg-blue-700 text-white rounded-lg py-2.5 text-sm font-semibold hover:bg-blue-800 disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  );
}
