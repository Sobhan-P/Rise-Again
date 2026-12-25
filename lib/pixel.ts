/** Meta Pixel events. Does nothing when NEXT_PUBLIC_META_PIXEL_ID is not set. */
type Fbq = (...args: unknown[]) => void;

export function track(event: 'ViewContent' | 'Lead' | 'CompleteRegistration' | 'StartTrial' | 'InitiateCheckout' | 'Purchase', params?: Record<string, unknown>, eventID?: string) {
  if (typeof window === 'undefined') return;
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (!fbq) return;
  fbq('track', event, params || {}, eventID ? { eventID } : undefined);
}
