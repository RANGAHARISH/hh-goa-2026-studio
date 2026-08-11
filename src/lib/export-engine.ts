export interface ExportOptions {
  scale?: number;
  fileName?: string;
}

export async function exportSvgToCanvas(
  svgElement: SVGSVGElement,
  scale = 2
): Promise<{ canvas: HTMLCanvasElement; blob: Blob }> {
  // Clone SVG element to isolate modification
  const svgClone = svgElement.cloneNode(true) as SVGSVGElement;

  // Read viewBox dimensions or bounding rect
  const viewBox = svgElement.viewBox.baseVal;
  const width = viewBox && viewBox.width ? viewBox.width : svgElement.clientWidth || 1080;
  const height = viewBox && viewBox.height ? viewBox.height : svgElement.clientHeight || 1440;

  const targetWidth = Math.round(width * scale);
  const targetHeight = Math.round(height * scale);

  svgClone.setAttribute('width', `${width}`);
  svgClone.setAttribute('height', `${height}`);

  const svgData = new XMLSerializer().serializeToString(svgClone);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        URL.revokeObjectURL(svgUrl);
        reject(new Error('Could not get 2D context for canvas export'));
        return;
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

      canvas.toBlob((blob) => {
        URL.revokeObjectURL(svgUrl);
        if (blob) {
          resolve({ canvas, blob });
        } else {
          reject(new Error('Canvas blob generation failed'));
        }
      }, 'image/png', 1.0);
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(svgUrl);
      reject(err);
    };

    img.src = svgUrl;
  });
}

export async function downloadPassPng(svgElement: SVGSVGElement, fileName = 'HH-Goa-2026-Passport.png'): Promise<Blob> {
  const { blob } = await exportSvgToCanvas(svgElement, 2);
  const downloadUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = downloadUrl;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(downloadUrl), 5000);
  return blob;
}
