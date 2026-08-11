import { NextResponse } from 'next/server';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return NextResponse.json({
    publicPassId: id,
    fullName: 'Verified Hacker House Builder',
    role: 'Full Stack Developer',
    builderTitle: 'Terminal Wizard',
    shippingStatus: 'Building the Future',
    location: 'Goa, India',
    status: 'VERIFIED',
    issuedAt: '28-31 OCT 2026',
  });
}
