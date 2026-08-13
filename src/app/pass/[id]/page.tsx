import React from 'react';
import fs from 'fs';
import path from 'path';
import { Metadata } from 'next';
import { PublicPassClient } from './PublicPassClient';
import { PassData } from '@/types/pass';

interface PageProps {
  params: Promise<{ id: string }>;
}

// Fetch pass data directly on the server from the local JSON store
function getPassData(id: string): PassData {
  try {
    const filePath = path.join(process.cwd(), 'public', 'uploads', `${id}.json`);
    if (fs.existsSync(filePath)) {
      const data = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(data);
    }
  } catch (e) {
    // ignore
  }

  // Fallback default mockup data
  return {
    publicPassId: id,
    format: 'builder-id',
    fullName: 'VERIFIED GOA BUILDER',
    role: 'CORE PROTOCOL ARCHITECT',
    builderTitle: 'Deployment Sadhu',
    shippingStatus: 'a beach-ready API',
    xHandle: 'hhgoa_builder',
    linkedin: '',
    github: '',
    instagram: '',
    email: '',
    website: 'hhgoa.com',
    location: 'Goa, India',
    techStack: 'Next.js, TypeScript, Solidity',
    beachBagItems: ['Coconut', 'VS Code', 'Lo-Fi Beats'],
    photoUrl: '',
    cropPos: { x: 0, y: 0, zoom: 0.95 },
    isGenerated: true,
    issuedAt: '28-31 OCT 2026',
    rarityTier: 'LEGENDARY',
    securityClearance: 'CORE ARCHITECT',
    teamMembers: [],
  };
}

// Generate dynamic OpenGraph tags so Twitter renders the image card automatically
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const passData = getPassData(id);
  const title = `${passData.fullName} | Hacker Goa House Builder Card`;
  const description = `🌴 Goa, but in builder mode. Just got my Hacker Goa House Builder Card 👀🔥`;
  
  // Set the dynamic share image URL pointing to the uploaded PNG on this server
  const imageUrl = `https://hh-goa-2026-studio-lovat.vercel.app/uploads/${id}.png`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'website',
      images: [
        {
          url: imageUrl,
          width: 1536,
          height: 1024,
          alt: `${passData.fullName} Builder Card`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export default async function PublicPassPage({ params }: PageProps) {
  const { id } = await params;
  const passData = getPassData(id);

  return <PublicPassClient id={id} initialPassData={passData} />;
}
