import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import dbConnect from '@/lib/db';
import Project from '@/models/Project';

export async function GET() {
    try {
        console.log('API: Fetching projects - Start');
        const session = await getSession();
        console.log('API: Session:', session ? `Found (${session.userId})` : 'Not found');

        if (!session || !session.userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const projects = await Project.find({ merchantId: session.userId }).sort({ createdAt: -1 });
        console.log('API: Found projects count:', projects.length);

        return NextResponse.json(projects);
    } catch (error: any) {
        console.error('Fetch projects error:', error);
        return NextResponse.json({
            error: 'Internal server error',
            details: error.message,
            stack: error.stack
        }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getSession();
        if (!session || !session.userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { name, domain, webhookUrl } = await req.json();

        if (!name) {
            return NextResponse.json({ error: 'Project name is required' }, { status: 400 });
        }

        await dbConnect();

        const project = await Project.create({
            merchantId: session.userId,
            name,
            domain,
            webhookUrl,
            status: 'ACTIVE'
        });

        return NextResponse.json(project, { status: 201 });
    } catch (error: any) {
        console.error('Create project error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
