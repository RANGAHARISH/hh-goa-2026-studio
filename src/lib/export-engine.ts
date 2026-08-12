/**
 * Fetches an image URL and converts it to a base64 data URL.
 * Falls back to the original URL if fetch fails.
 */
async function toDataUrl(url: string): Promise<string> {
  // Skip if already a data URL
  if (url.startsWith('data:')) return url;
  try {
    const res = await fetch(url, { mode: 'cors' });
    const blob = await res.blob();
    return await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch {
    return url; // fallback
  }
}

/**
 * Walk every <image> element in the cloned SVG and replace
 * external href URLs with inline base64 data URLs.
 */
async function inlineAllImages(svg: SVGSVGElement): Promise<void> {
  const imgs = svg.querySelectorAll('image');
  await Promise.all(
    Array.from(imgs).map(async (el) => {
      const href =
        el.getAttribute('href') ||
        el.getAttributeNS('http://www.w3.org/1999/xlink', 'href') ||
        '';
      if (href.startsWith('http')) {
        const dataUrl = await toDataUrl(href);
        el.setAttribute('href', dataUrl);
        el.removeAttributeNS('http://www.w3.org/1999/xlink', 'href');
      }
    })
  );
}

/**
 * Inline @import font CSS so text renders in the exported image.
 */
async function inlineFontCss(svg: SVGSVGElement): Promise<void> {
  for (const styleEl of Array.from(svg.querySelectorAll('style'))) {
    const css = styleEl.textContent || '';
    const m = css.match(/@import\s+url\(['"]?([^'")\s]+)['"]?\)/);
    if (m?.[1]) {
      try {
        const fontCss = await (await fetch(m[1])).text();
        styleEl.textContent = css.replace(/@import[^;]+;?/, '') + '\n' + fontCss;
      } catch { /* ignore */ }
    }
  }
}

export async function exportSvgToCanvas(
  svgElement: SVGSVGElement,
  scale = 2
): Promise<{ canvas: HTMLCanvasElement; blob: Blob }> {
  const clone = svgElement.cloneNode(true) as SVGSVGElement;

  const vb = svgElement.viewBox.baseVal;
  const w = vb?.width || svgElement.clientWidth || 1536;
  const h = vb?.height || svgElement.clientHeight || 1024;
  const tw = Math.round(w * scale);
  const th = Math.round(h * scale);

  clone.setAttribute('width', String(w));
  clone.setAttribute('height', String(h));
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink');

  // Critical: convert all external images to base64 so canvas doesn't taint
  await inlineAllImages(clone);
  await inlineFontCss(clone);

  const svgData = new XMLSerializer().serializeToString(clone);
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const svgUrl = URL.createObjectURL(svgBlob);

  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = tw;
      canvas.height = th;
      const ctx = canvas.getContext('2d')!;
      if (!ctx) { URL.revokeObjectURL(svgUrl); reject(new Error('No 2D ctx')); return; }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, tw, th);
      canvas.toBlob(
        (blob) => {
          URL.revokeObjectURL(svgUrl);
          blob ? resolve({ canvas, blob }) : reject(new Error('Blob failed'));
        },
        'image/png',
        1.0
      );
    };
    img.onerror = (err) => { URL.revokeObjectURL(svgUrl); reject(err); };
    img.src = svgUrl;
  });
}

export async function downloadPassPng(
  svgElement: SVGSVGElement,
  fileName = 'HH-Goa-2026-BuilderCard.png'
): Promise<Blob> {
  const { blob } = await exportSvgToCanvas(svgElement, 2);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return blob;
}
