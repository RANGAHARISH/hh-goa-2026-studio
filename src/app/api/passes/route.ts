import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { publicPassId, imageBase64, ...passData } = body;

    if (!publicPassId) {
      return NextResponse.json({ error: 'Missing publicPassId' }, { status: 400 });
    }

    // Ensure public/uploads directory exists
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Save PNG image if provided
    if (imageBase64) {
      const base64Data = imageBase64.replace(/^data:image\/png;base64,/, '');
      const filePath = path.join(uploadDir, `${publicPassId}.png`);
      fs.writeFileSync(filePath, base64Data, 'base64');
    }

    // Save Pass Data JSON
    const dataFilePath = path.join(uploadDir, `${publicPassId}.json`);
    fs.writeFileSync(dataFilePath, JSON.stringify({ ...passData, publicPassId }, null, 2), 'utf-8');

    return NextResponse.json({
      success: true,
      publicPassId,
      message: 'Pass uploaded successfully',
    });
  } catch (error) {
    console.error('Upload API Error:', error);
    return NextResponse.json({ error: 'Failed to upload pass' }, { status: 500 });
  }
}
