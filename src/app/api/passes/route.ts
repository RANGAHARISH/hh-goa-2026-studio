import { NextResponse } from 'next/server';
import { passFormSchema } from '@/lib/validations';
import { generatePassId } from '@/lib/pass-id';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = passFormSchema.safeParse(body);

    const publicPassId = body.publicPassId || generatePassId();

    return NextResponse.json({
      success: true,
      publicPassId,
      message: 'Pass published successfully',
      data: {
        publicPassId,
        fullName: body.fullName,
        role: body.role,
        builderTitle: body.builderTitle,
        shippingStatus: body.shippingStatus,
        publishedAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to publish pass' }, { status: 500 });
  }
}
