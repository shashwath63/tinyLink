import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const links = await prisma.link.findMany({
            orderBy: { createdAt: 'desc' },
        });
        return NextResponse.json(links);
    } catch (error) {
        console.error('Error fetching links:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { url, code } = body;

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        // Validate URL format
        try {
            new URL(url);
        } catch (e) {
            return NextResponse.json({ error: 'Invalid URL format' }, { status: 400 });
        }

        let shortCode = code;

        if (shortCode) {
            // Validate custom code format [A-Za-z0-9_-]{3,20}
            const codeRegex = /^[A-Za-z0-9_-]{3,20}$/;
            if (!codeRegex.test(shortCode)) {
                return NextResponse.json(
                    { error: 'Custom code must be 3-20 characters (letters, numbers, -, _)' },
                    { status: 400 }
                );
            }

            // Check uniqueness
            const existing = await prisma.link.findUnique({
                where: { shortCode },
            });

            if (existing) {
                return NextResponse.json(
                    { error: 'Short code already exists' },
                    { status: 409 }
                );
            }
        } else {
            // Generate random code
            // Simple generation: 6 chars
            // Retry if collision (unlikely with sufficient length but good practice)
            let attempts = 0;
            while (attempts < 5) {
                const generated = Math.random().toString(36).substring(2, 8);
                const existing = await prisma.link.findUnique({
                    where: { shortCode: generated },
                });
                if (!existing) {
                    shortCode = generated;
                    break;
                }
                attempts++;
            }
            if (!shortCode) {
                return NextResponse.json({ error: 'Failed to generate unique code' }, { status: 500 });
            }
        }

        const link = await prisma.link.create({
            data: {
                originalUrl: url,
                shortCode,
            },
        });

        return NextResponse.json(link, { status: 201 });

    } catch (error) {
        console.error('Error creating link:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
