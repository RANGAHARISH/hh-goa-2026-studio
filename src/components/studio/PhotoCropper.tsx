'use client';

import React, { useRef, useState } from 'react';
import { CropPosition } from '@/types/pass';
import { processUploadedFile } from '@/lib/photo-utils';
import { Upload, ZoomIn, RotateCcw, Image as ImageIcon, ShieldCheck } from 'lucide-react';

interface PhotoCropperProps {
  photoUrl: string;
  cropPos: CropPosition;
  onChangePhoto: (url: string) => void;
  onChangeCrop: (crop: CropPosition) => void;
}

export const PhotoCropper: React.FC<PhotoCropperProps> = ({
  photoUrl,
  cropPos,
  onChangePhoto,
  onChangeCrop,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await processUploadedFile(file);
      onChangePhoto(dataUrl);
      onChangeCrop({ x: 0, y: 0, zoom: 1 });
    } catch (err) {
      alert('Failed to process image file. Please try another JPG, PNG or WEBP image.');
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await processUploadedFile(file);
      onChangePhoto(dataUrl);
      onChangeCrop({ x: 0, y: 0, zoom: 1 });
    } catch (err) {
      alert('Failed to process image file.');
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!photoUrl) return;
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!dragStart || !photoUrl) return;
    const deltaX = (e.clientX - dragStart.x) * 0.2;
    const deltaY = (e.clientY - dragStart.y) * 0.2;

    onChangeCrop({
      ...cropPos,
      x: Math.max(-50, Math.min(50, cropPos.x + deltaX)),
      y: Math.max(-50, Math.min(50, cropPos.y + deltaY)),
    });
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => setDragStart(null);

  return (
    <div className="bg-[#071b14] border border-[#ffe600]/20 rounded-2xl p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-white text-base flex items-center gap-2">
          <ImageIcon className="w-5 h-5 text-[#ffe600]" />
          1. BUILDER PHOTO
        </h3>
        <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          100% On-Device Privacy
        </span>
      </div>

      {!photoUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-[#ffe600] bg-[#ffe600]/10 scale-[0.99]'
              : 'border-[#ffe600]/30 hover:border-[#ffe600] bg-[#0f382a]/50 hover:bg-[#0f382a]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            onChange={handleFileSelect}
            className="hidden"
          />
          <div className="w-14 h-14 mx-auto rounded-full bg-[#ffe600]/10 border border-[#ffe600]/40 flex items-center justify-center text-[#ffe600] mb-3">
            <Upload className="w-7 h-7" />
          </div>
          <p className="font-extrabold text-white text-base">Drop photo here or click to browse</p>
          <p className="text-xs text-emerald-200/70 mt-1 font-mono">
            JPG, PNG, WEBP & HEIC • Auto upper-center face crop
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {/* Interactive Drag & Crop Preview Canvas */}
          <div
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            className="relative w-full h-56 bg-black/40 rounded-xl overflow-hidden cursor-grab active:cursor-grabbing border border-[#ffe600]/30 flex items-center justify-center"
          >
            <img
              src={photoUrl}
              alt="Uploaded photo preview"
              className="max-h-full object-contain pointer-events-none transition-transform duration-75"
              style={{
                transform: `translate(${cropPos.x}px, ${cropPos.y}px) scale(${cropPos.zoom})`,
              }}
            />
            <div className="absolute top-2 right-2 bg-black/70 px-2 py-1 rounded text-[10px] font-mono text-[#ffe600]">
              Drag to reposition photo
            </div>
          </div>

          {/* Controls: Zoom Slider & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-3 flex-1 min-w-[200px]">
              <ZoomIn className="w-4 h-4 text-[#ffe600]" />
              <input
                type="range"
                min="0.5"
                max="2.5"
                step="0.05"
                value={cropPos.zoom}
                onChange={(e) => onChangeCrop({ ...cropPos, zoom: parseFloat(e.target.value) })}
                className="w-full accent-[#ffe600] bg-emerald-950 h-1.5 rounded-lg cursor-pointer"
              />
              <span className="font-mono text-xs text-[#ffe600] w-12 text-right">
                {Math.round(cropPos.zoom * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onChangeCrop({ x: 0, y: 0, zoom: 1 })}
                className="p-2 rounded-lg bg-[#0c3827] text-white hover:bg-[#0f382a] border border-[#ffe600]/30 transition-all text-xs flex items-center gap-1 font-mono"
                title="Reset Crop"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2 rounded-lg bg-[#ffe600] text-[#0a231a] hover:bg-[#ffd700] transition-all text-xs font-bold font-sans"
              >
                Replace Photo
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
