export interface ShareOptions {
  title: string;
  text: string;
  url?: string;
  imageBlob?: Blob;
}

export async function shareToX(options: ShareOptions): Promise<{ success: boolean; method: 'web-share' | 'x-intent' | 'copied' }> {
  const tweetText = options.url ? `${options.text}\n${options.url}` : options.text;

  // We are bypassing the native OS Share dialog (navigator.share) because on desktop Windows/Mac
  // it opens a generic system popup instead of Twitter/X.
  // Instead, we directly open the X (Twitter) composer intent.
  const xIntentUrl = `https://x.com/intent/post?text=${encodeURIComponent(tweetText)}`;
  window.open(xIntentUrl, '_blank', 'noopener,noreferrer');
  
  return { success: true, method: 'x-intent' };
}
