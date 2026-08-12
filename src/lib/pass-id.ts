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
  'AI / ML Agents',
  'DeFi Infrastructure',
  'Zero-Knowledge Proofs',
  'Web3 Protocols',
  'DevTools & Infra',
  'Cybersecurity & Auth',
  'Consumer Crypto',
  'Full Stack Systems'
] as const;

export const SHIPPING_STATUSES = [
  'SolSurfers',
  'GoaDevs',
  'ByteBrains',
  'CyberPirates',
  'AlphaSquad',
  'CodeCraft',
  'SunHackers',
  'TerminalTitans'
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
  if (builderTitle.includes('Infra') || builderTitle.includes('Proofs')) return 'CORE ARCHITECT';
  if (builderTitle.includes('Protocols') || builderTitle.includes('DeFi')) return 'PROTOCOL SURFER';
  if (builderTitle.includes('AI') || builderTitle.includes('DevTools')) return 'SHIPPING VIP';
  return 'BUILDER';
}
