export type PassFormat = 'builder-id' | 'boarding-pass' | 'pfp-frame';

export interface CropPosition {
  x: number; // offset X percentage (-50 to 50)
  y: number; // offset Y percentage (-50 to 50)
  zoom: number; // scale (0.5 to 3)
}

export interface TeamMember {
  id: string;
  fullName: string;
  role: string;
  builderTitle: string;
  xHandle?: string;
  photoUrl?: string;
  cropPos: CropPosition;
}

export interface PassData {
  publicPassId: string;
  format: PassFormat;
  fullName: string;
  role: string;
  builderTitle: string;
  shippingStatus: string;
  xHandle: string;
  linkedin: string;
  github: string;
  instagram: string;
  email: string;
  website: string;
  location: string;
  techStack: string;
  beachBagItems: string[];
  photoUrl: string;
  cropPos: CropPosition;
  isGenerated: boolean;
  issuedAt: string;
  rarityTier: 'COMMON' | 'EPIC' | 'LEGENDARY' | 'FOUNDER';
  securityClearance: 'BUILDER' | 'CORE ARCHITECT' | 'PROTOCOL SURFER' | 'SHIPPING VIP';
  teamMembers: TeamMember[];
}

export interface HypeLevel {
  label: string;
  percentage: number;
  message: string;
  color: string;
}
