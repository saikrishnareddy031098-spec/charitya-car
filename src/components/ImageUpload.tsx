'use client';
import { useState } from 'react';

interface Props {
  images: string[];
  onChange: (images: string[]) => void;
}

export default function ImageUpload({ images, onChange }: Props) {
  const [uploading, setUploading] = useState(false);

  const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    const urls: string[] = [];

    for (const file of files) {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('upload_preset', process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET!);
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        { method: 'POST', body: fd }
      );
      const data = await res.json();
      urls.push(data.secure_url);
    }

    onChange([...images, ...urls]);
    setUploading(false);
  };

  const remove = (url: string) => onChange(images.filter(i => i !== url));

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-3">
        {images.map((url, i) => (
          <div key={i} className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200">
            <img src={url} className="w-full h-full object-cover" alt="" />
            <button
              type="button"
              onClick={() => remove(url)}
              className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
            >×</button>
          </div>
        ))}
      </div>
      <label className="cursor-pointer inline-flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-sm px-4 py-2 rounded-lg border border-dashed border-gray-300">
        {uploading ? 'Uploading...' : '+ Add Photos'}
        <input type="file" multiple accept="image/*" className="hidden" onChange={upload} disabled={uploading} />
      </label>
    </div>
  );
}
