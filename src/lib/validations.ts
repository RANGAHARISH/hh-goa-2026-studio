import { z } from 'zod';

export const passFormSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(40, 'Name too long'),
  role: z.string().min(2, 'Role required').max(50, 'Role too long'),
  builderTitle: z.string().min(2, 'Title required'),
  shippingStatus: z.string().min(2, 'Shipping status required'),
  xHandle: z.string().max(30).optional().or(z.literal('')),
  linkedin: z.string().max(80).optional().or(z.literal('')),
  github: z.string().max(80).optional().or(z.literal('')),
  instagram: z.string().max(50).optional().or(z.literal('')),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  website: z.string().max(100).optional().or(z.literal('')),
  location: z.string().max(50).optional().or(z.literal('')),
  techStack: z.string().max(80).optional().or(z.literal('')),
});

export const MANDATORY_HASHTAG = '#FrameInGoa';

export function enforceCaptionHashtag(userCaption: string): string {
  if (!userCaption || userCaption.trim() === '') {
    return `Just landed in Goa to build, ship & repeat. Meet my HH Goa 2026 Builder Passport! ${MANDATORY_HASHTAG}`;
  }
  if (!userCaption.includes(MANDATORY_HASHTAG)) {
    return `${userCaption.trim()} ${MANDATORY_HASHTAG}`;
  }
  return userCaption.trim();
}
