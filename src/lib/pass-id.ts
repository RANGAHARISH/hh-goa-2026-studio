// Excludes visually ambiguous characters: 0, O, 1, I
const ALLOWED_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

export function generatePassId(prefix = 'HHGOA-2026'): string {
  let result = '';
  for (let i = 0; i < 4; i++) {
    const randomIndex = Math.floor(Math.random() * ALLOWED_CHARS.length);
    result += ALLOWED_CHARS[randomIndex];
  }
  return `${prefix}-${result}`;
}

export function isValidPassId(id: string): boolean {
  if (!id) return false;
  // Suffix portion must not contain visually ambiguous characters 0, O, 1, I
  const parts = id.split('-');
  const suffix = parts[parts.length - 1];
  const forbiddenRegex = /[0O1I]/;
  if (forbiddenRegex.test(suffix)) return false;
  const validPattern = /^(HH26|HHGOA-2026|HHGOA)-[2-9A-HJ-NP-Z]{4,8}$/i;
  return validPattern.test(id);
}

export const BUILDER_TITLES = [
  'Wave Rider',
  'Cache Raider',
  'Terminal Surfer',
  'Deployment Sadhu',
  'Binary Beachcomber',
  'Coconut Courier',
  'Night Champion',
  'Harbor Hopper',
  'Comfort Coder',
  'Palm Pilot',
  'Sunset Hacker',
  'Chai Craftsman',
  'Monsoon Architect',
  'Vagator Voyager'
] as const;

export const SHIPPING_STATUSES = [
  'a beach-ready API',
  'cold brew & clean code',
  'open source waves',
  'deadlines in paradise',
  'zero-dependency chaos',
  'a tropical tan & working build',
  'the next big protocol',
  'chai-fueled commits',
  'an MVP before sunset',
  'async microservices by the sea'
] as const;

export function getRandomTitle(): string {
  return BUILDER_TITLES[Math.floor(Math.random() * BUILDER_TITLES.length)];
}

export function getRandomShipping(): string {
  return SHIPPING_STATUSES[Math.floor(Math.random() * SHIPPING_STATUSES.length)];
}

/**
 * Deterministically pick a title based on the Pass ID so it remains consistent
 */
export function getDeterministicTitle(passId: string): string {
  let hash = 0;
  for (let i = 0; i < passId.length; i++) {
    hash = passId.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % BUILDER_TITLES.length;
  return BUILDER_TITLES[index];
}

export function calculateClearance(builderTitle: string): 'BUILDER' | 'CORE ARCHITECT' | 'PROTOCOL SURFER' | 'SHIPPING VIP' {
  if (builderTitle.includes('Architect') || builderTitle.includes('Sadhu')) return 'CORE ARCHITECT';
  if (builderTitle.includes('Surfer') || builderTitle.includes('Voyager')) return 'PROTOCOL SURFER';
  if (builderTitle.includes('Champion') || builderTitle.includes('Wizard')) return 'SHIPPING VIP';
  return 'BUILDER';
}
