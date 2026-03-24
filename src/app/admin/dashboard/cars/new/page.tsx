'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import ImageUpload from '@/components/ImageUpload';

const defaults = {
  make: '', model: '', year: new Date().getFullYear(), price: 0,
  mileage: 0, fuel_type: 'Petrol', transmission: 'Manual',
  color: '', description: '', youtube_id: '', images: [] as string[],
};

export default function NewCar() {
  const [form, setForm] = useState(defaults);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const set = (k: string, v: string | number | string[]) => setForm(f => ({ ...f, [k]: v }));

  const save = async () => {
    setSaving(true);
    const { error } = await supabase.from('cars').insert(form);
    if (!error) router.push('/admin/dashboard');
    else { alert(error.message); setSaving(false); }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-2xl mx-auto px-4">
        <a href="/admin/dashboard" className="text-sm text-blue-600 hover:underline mb-6 block">← Back</a>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New Car</h1>
          <div className="grid grid-cols-2 gap-4">
            {[['make','Make'],['model','Model'],['color','Color']].map(([k, ph]) => (
              <input key={k} placeholder={ph} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={(form as unknown as Record<string, string>)[k]} onChange={e => set(k, e.target.value)} />
            ))}
            {[['year','Year'],['price','Price ($)'],['mileage','Mileage (km)']].map(([k, ph]) => (
              <input key={k} type="number" placeholder={ph} className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={(form as unknown as Record<string, number>)[k]} onChange={e => set(k, Number(e.target.value))} />
            ))}
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.fuel_type} onChange={e => set('fuel_type', e.target.value)}>
              {['Petrol','Diesel','Electric','Hybrid'].map(v => <option key={v}>{v}</option>)}
            </select>
            <select className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.transmission} onChange={e => set('transmission', e.target.value)}>
              {['Manual','Automatic'].map(v => <option key={v}>{v}</option>)}
            </select>
            <input placeholder="YouTube Video ID (e.g. dQw4w9WgXcQ)" className="col-span-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={form.youtube_id} onChange={e => set('youtube_id', e.target.value)} />
            <textarea rows={4} placeholder="Description" className="col-span-2 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              value={form.description} onChange={e => set('description', e.target.value)} />
          </div>

          <div className="mt-5">
            <label className="text-sm font-medium text-gray-700 block mb-2">Photos</label>
            <ImageUpload images={form.images} onChange={imgs => set('images', imgs)} />
          </div>

          <button onClick={save} disabled={saving || !form.make || !form.model}
            className="mt-6 w-full bg-blue-700 text-white rounded-lg py-2.5 text-sm font-semibold hover:bg-blue-800 disabled:opacity-50">
            {saving ? 'Saving...' : 'Add Car'}
          </button>
        </div>
      </div>
    </div>
  );
}
