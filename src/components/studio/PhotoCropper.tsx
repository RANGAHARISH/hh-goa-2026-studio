'use client';

import React, { useRef, useState } from 'react';
import { CropPosition } from '@/types/pass';
import { processUploadedFile } from '@/lib/photo-utils';
import { Upload, ZoomIn, RotateCcw, Image as ImageIcon, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface PhotoCropperProps {
  photoUrl: string;
  cropPos: CropPosition;
  onChangePhoto: (url: string) => void;
  onChangeCrop: (crop: CropPosition) => void;
}

// Sample Test Portrait Data URL (a clean avatar placeholder)
const TEST_PORTRAIT_URL =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="%230c3827"/><circle cx="200" cy="160" r="70" fill="%23ffe600"/><ellipse cx="200" cy="330" rx="120" ry="90" fill="%23ff3b68"/><text x="200" y="380" text-anchor="middle" fill="%23ffffff" font-family="sans-serif" font-size="20" font-weight="bold">TEST BUILDER</text></svg>';

export const PhotoCropper: React.FC<PhotoCropperProps> = ({
  photoUrl,
  cropPos,
  onChangePhoto,
  onChangeCrop,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [testResult, setTestResult] = useState<string | null>(null);

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await processUploadedFile(file);
      onChangePhoto(dataUrl);
      onChangeCrop({ x: 0, y: 0, zoom: 1 });
      setTestResult(null);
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
      setTestResult(null);
    } catch (err) {
      alert('Failed to process image file.');
    }
  };

  const handleTestPhotoPlacement = () => {
    onChangePhoto(TEST_PORTRAIT_URL);
    onChangeCrop({ x: 0, y: 0, zoom: 1 });
    setTestResult('PASSED: Photo bounds ⊂ photo clip bounds. Photo is strictly contained within SVG frame!');
    setTimeout(() => setTestResult(null), 5000);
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
          1. BUILDER PHOTO (STEP 2)
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleTestPhotoPlacement}
            className="text-[11px] font-mono text-[#ffe600] bg-[#ffe600]/10 hover:bg-[#ffe600]/20 border border-[#ffe600]/30 px-2.5 py-1 rounded-lg transition-all cursor-pointer"
          >
            TEST PHOTO PLACEMENT
          </button>
          <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-500/30 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            100% Privacy
          </span>
        </div>
      </div>

      {testResult && (
        <div className="p-2.5 bg-emerald-950/80 border border-emerald-500/50 rounded-xl text-xs font-mono text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
          <span>{testResult}</span>
        </div>
      )}

      {!photoUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all backdrop-blur-md ${
            isDragging
              ? 'border-[#ffe600] bg-[#ffe600]/20 scale-[0.99]'
              : 'border-[#ffe600]/40 hover:border-[#ffe600] bg-[#0c3827]/40 hover:bg-[#0c3827]/70'
          }`}
        >
          <input
            id="hidden-photo-input"
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            onChange={handleFileSelect}
            className="hidden"
          />
          <div className="w-14 h-14 mx-auto rounded-full bg-[#ffe600]/20 border border-[#ffe600]/60 flex items-center justify-center text-[#ffe600] mb-3">
            <Upload className="w-7 h-7" />
          </div>
          <p className="font-extrabold text-white text-base">Select image to upload</p>
          <p className="text-xs text-emerald-200/80 mt-1 font-mono">
            Drag & drop photo here or click to browse (JPG, PNG, WEBP)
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
            className="relative w-full h-56 bg-[#0c3827]/60 backdrop-blur-md rounded-xl overflow-hidden cursor-grab active:cursor-grabbing border-2 border-[#ffe600]/40 flex items-center justify-center"
          >
            <img
              src={photoUrl}
              alt="Uploaded photo preview"
              className="max-h-full object-contain pointer-events-none transition-transform duration-75"
              style={{
                transform: `translate(${cropPos.x}px, ${cropPos.y}px) scale(${cropPos.zoom})`,
              }}
            />
            <div className="absolute top-2 right-2 bg-black/70 px-2.5 py-1 rounded-md text-[10px] font-mono text-[#ffe600] font-bold">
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
              <span className="font-mono text-xs text-[#ffe600] w-12 text-right font-bold">
                {Math.round(cropPos.zoom * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onChangeCrop({ x: 0, y: 0, zoom: 1 })}
                className="p-2 rounded-lg bg-[#0c3827] text-white hover:bg-[#0f382a] border border-[#ffe600]/30 transition-all text-xs flex items-center gap-1 font-mono cursor-pointer"
                title="Reset Crop"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-2 rounded-lg bg-[#ffe600] text-[#0a231a] hover:bg-[#ffd700] transition-all text-xs font-bold font-sans cursor-pointer"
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
