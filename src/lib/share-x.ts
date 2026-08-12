export interface ShareOptions {
  title: string;
  text: string;
  url?: string;
  imageBlob?: Blob;
}

export async function shareToX(options: ShareOptions): Promise<{ success: boolean; method: 'web-share' | 'x-intent' | 'copied' }> {
  const tweetText = options.url ? `${options.text}\n${options.url}` : options.text;

  // Try Web Share API (mobile browsers supporting direct image file sharing)
  if (typeof navigator !== 'undefined' && navigator.canShare) {
    try {
      const shareData: ShareData = {
        title: options.title,
        text: tweetText,
      };

      if (options.imageBlob) {
        const file = new File([options.imageBlob], 'HH-Goa-2026-BuilderCard.png', { type: 'image/png' });
        if (navigator.canShare({ files: [file] })) {
          shareData.files = [file];
        }
      }

      await navigator.share(shareData);
      return { success: true, method: 'web-share' };
    } catch (err: unknown) {
      if ((err as Error).name === 'AbortError') {
        return { success: false, method: 'web-share' };
      }
      console.warn('Web Share failed, falling back to X intent:', err);
    }
  }

  // Fallback to X web intent
  const xIntentUrl = `https://x.com/intent/post?text=${encodeURIComponent(tweetText)}`;
  window.open(xIntentUrl, '_blank', 'noopener,noreferrer');
  return { success: true, method: 'x-intent' };
}
