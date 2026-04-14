'use client';

import Image from 'next/image';
import { Plus, Trash2, ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  onAdd: (url: string) => void;
  onRemove: (index: number) => void;
  maxImages?: number;
}

export default function ImageUploader({ 
  images, 
  onAdd, 
  onRemove, 
  maxImages = 10 
}: ImageUploaderProps) {
  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem('imageUrl') as HTMLInputElement;
    if (input.value.trim()) {
      onAdd(input.value.trim());
      input.value = '';
    }
  };

  return (
    <div className="bg-dark-900 rounded-2xl p-6">
      <h3 className="text-white font-display text-lg uppercase tracking-wider mb-6">
        Imágenes
      </h3>

      {/* URL input */}
      <form onSubmit={handleAdd} className="flex gap-3 mb-4">
        <input
          type="url"
          name="imageUrl"
          className="flex-1 px-4 py-3 bg-dark-800 border border-dark-700 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:border-white/50 transition-colors"
          placeholder="URL de la imagen (Cloudinary, Unsplash, etc.)"
        />
        <button
          type="submit"
          disabled={images.length >= maxImages}
          className="px-4 py-3 bg-white text-dark-900 font-semibold rounded-xl hover:bg-dark-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="w-5 h-5" />
        </button>
      </form>

      {/* Images Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {images.map((img, index) => (
          <div key={index} className="relative group aspect-square rounded-xl overflow-hidden bg-dark-800">
            <Image
              src={img}
              alt={`Producto ${index + 1}`}
              fill
              className="object-cover"
            />
            <button
              type="button"
              onClick={() => onRemove(index)}
              className="absolute top-2 right-2 p-2 bg-red-500 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            {index === 0 && (
              <span className="absolute bottom-2 left-2 px-2 py-1 bg-white text-dark-900 text-xs font-bold rounded">
                Principal
              </span>
            )}
          </div>
        ))}
        
        {images.length < maxImages && (
          <div className="aspect-square rounded-xl border-2 border-dashed border-dark-700 flex flex-col items-center justify-center text-dark-500">
            <ImageIcon className="w-8 h-8 mb-2" />
            <span className="text-xs">Max {maxImages} imágenes</span>
          </div>
        )}
      </div>
    </div>
  );
}
