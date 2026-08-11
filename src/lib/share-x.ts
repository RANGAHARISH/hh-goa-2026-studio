import { enforceCaptionHashtag } from './validations';

export interface ShareOptions {
  title: string;
  text: string;
  url: string;
  imageBlob?: Blob;
}

export async function shareToX(options: ShareOptions): Promise<{ success: boolean; method: 'web-share' | 'x-intent' | 'copied' }> {
  const finalCaption = enforceCaptionHashtag(options.text);
  const shareUrl = options.url || window.location.href;

  // Try Web Share API (especially useful on mobile browsers supporting file sharing)
  if (typeof navigator !== 'undefined' && navigator.canShare) {
    try {
      const shareData: ShareData = {
        title: options.title,
        text: `${finalCaption}\n${shareUrl}`,
      };

      if (options.imageBlob) {
        const file = new File([options.imageBlob], 'HH-Goa-2026-Passport.png', { type: 'image/png' });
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
  const tweetText = `${finalCaption}\n${shareUrl}`;
  const xIntentUrl = `https://x.com/intent/post?text=${encodeURIComponent(tweetText)}`;
  window.open(xIntentUrl, '_blank', 'noopener,noreferrer');
  return { success: true, method: 'x-intent' };
}
