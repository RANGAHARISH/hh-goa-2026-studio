import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const dataFilePath = path.join(process.cwd(), 'public', 'uploads', `${id}.json`);

    if (fs.existsSync(dataFilePath)) {
      const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
      const passData = JSON.parse(fileContent);
      return NextResponse.json(passData);
    }

    // Fallback if not found
    return NextResponse.json({
      publicPassId: id,
      fullName: 'Verified Goa Builder',
      role: 'Core Protocol Architect',
      builderTitle: 'Deployment Sadhu',
      shippingStatus: 'a beach-ready API',
      location: 'Goa, India',
      status: 'VERIFIED',
      issuedAt: '28-31 OCT 2026',
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to retrieve pass' }, { status: 500 });
  }
}
