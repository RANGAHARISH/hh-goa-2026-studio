import { CropPosition } from '@/types/pass';

export async function processUploadedFile(file: File): Promise<string> {
  const isHeic = file.name.toLowerCase().endsWith('.heic') || file.type.includes('heic') || file.type.includes('heif');

  let fileToProcess: Blob = file;

  if (isHeic) {
    try {
      // Safely attempt dynamic import of heic2any
      const heicModule = await import('heic2any' as any).catch(() => null);
      if (heicModule && heicModule.default) {
        const converted = await heicModule.default({ blob: file, toType: 'image/jpeg', quality: 0.9 });
        fileToProcess = Array.isArray(converted) ? converted[0] : converted;
      }
    } catch (err) {
      console.warn('HEIC conversion warning, using standard reader fallback:', err);
    }
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (!result) {
        reject(new Error('Failed to read image file'));
        return;
      }

      // Downscale large image client-side to maximum 1200px for optimal canvas SVG rendering speed
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_DIM = 1200;
        let width = img.width;
        let height = img.height;

        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result); // Fallback to raw data URL
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.92));
      };
      img.onerror = () => resolve(result);
      img.src = result;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(fileToProcess);
  });
}

export function getDefaultCrop(): CropPosition {
  return { x: 0, y: 0, zoom: 0.95 };
}

export function clampCrop(crop: CropPosition): CropPosition {
  return {
    x: Math.max(-50, Math.min(50, crop.x)),
    y: Math.max(-50, Math.min(50, crop.y)),
    zoom: Math.max(0.5, Math.min(3, crop.zoom)),
  };
}
