import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ code: string }> }
) {
    try {
        const { code } = await params;
        const link = await prisma.link.findUnique({
            where: { shortCode: code },
        });

        if (!link) {
            return new NextResponse('Not Found', { status: 404 });
        }

        // Async update stats (fire and forget to speed up redirect)
        // In serverless, we might need to await this or use a queue, but for this assignment await is safer.
        await prisma.link.update({
            where: { id: link.id },
            data: {
                clicks: { increment: 1 },
                lastClickedAt: new Date(),
            },
        });

        return NextResponse.redirect(link.originalUrl);
    } catch (error) {
        console.error('Error handling redirect:', error);
        return new NextResponse('Internal Server Error', { status: 500 });
    }
}
