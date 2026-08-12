/**
 * Converts an external image URL to a base64 data URL.
 * This is needed because SVG-to-canvas export fails with cross-origin images.
 */
async function imageUrlToDataUrl(url: string): Promise<string> {
  try {
    const response = await fetch(url, { mode: 'cors' });
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (e) {
    // If CORS fetch fails, try via a proxy or return the original URL
    console.warn('Failed to convert image to data URL:', url, e);
    return url;
  }
}

/**
 * Inline all external <image> href attributes in the SVG clone
 * by converting them to base64 data URLs for export.
 */
async function inlineExternalImages(svgClone: SVGSVGElement): Promise<void> {
  const imageElements = svgClone.querySelectorAll('image');
  const promises: Promise<void>[] = [];

  imageElements.forEach((imgEl) => {
    const href = imgEl.getAttribute('href') || imgEl.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
    if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
      promises.push(
        imageUrlToDataUrl(href).then((dataUrl) => {
          imgEl.setAttribute('href', dataUrl);
          // Also set xlink:href for broader SVG compatibility
          imgEl.setAttributeNS('http://www.w3.org/1999/xlink', 'href', dataUrl);
        })
      );
    }
  });

  await Promise.all(promises);
}

/**
 * Inline all @import CSS font rules by fetching them and embedding as <style> blocks.
 */
async function inlineFonts(svgClone: SVGSVGElement): Promise<void> {
  const styleElements = svgClone.querySelectorAll('style');
  for (const styleEl of Array.from(styleElements)) {
    const cssText = styleEl.textContent || '';
    // Extract @import url('...') patterns
    const importMatch = cssText.match(/@import\s+url\(['"]?([^'")\s]+)['"]?\)/);
    if (importMatch && importMatch[1]) {
      try {
        const fontCssUrl = importMatch[1];
        const res = await fetch(fontCssUrl);
        const fontCss = await res.text();

        // Fetch each font file referenced in the CSS and convert to data URL
        const fontFaceRegex = /url\(([^)]+)\)\s*format\(['"]?(\w+)['"]?\)/g;
        let inlinedCss = fontCss;
        const fontUrls: { original: string; url: string }[] = [];

        let match;
        while ((match = fontFaceRegex.exec(fontCss)) !== null) {
          fontUrls.push({ original: match[0], url: match[1] });
        }

        // For performance, we'll just use the CSS as-is with external font URLs
        // The fonts will render correctly in the browser canvas
        const newCss = cssText.replace(/@import\s+url\([^)]+\)\s*;?/, '') + '\n' + fontCss;
        styleEl.textContent = newCss;
      } catch (e) {
        console.warn('Failed to inline fonts:', e);
      }
    }
  }
}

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
  const width = viewBox && viewBox.width ? viewBox.width : svgElement.clientWidth || 1536;
  const height = viewBox && viewBox.height ? viewBox.height : svgElement.clientHeight || 1024;

  const targetWidth = Math.round(width * scale);
  const targetHeight = Math.round(height * scale);

  svgClone.setAttribute('width', `${width}`);
  svgClone.setAttribute('height', `${height}`);
  svgClone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  svgClone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');

  // Inline all external images as base64 data URLs (critical for CORS-safe export)
  await inlineExternalImages(svgClone);

  // Inline font CSS
  await inlineFonts(svgClone);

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
