import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { transactions as transactionsTable } from '@/db/schema';
import { desc, eq } from 'drizzle-orm';
import { auth } from '@clerk/nextjs/server';

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const transactions = await db.query.transactions.findMany({
      where: eq(transactionsTable.userId, userId),
      orderBy: [desc(transactionsTable.date), desc(transactionsTable.id)],
    });
    return NextResponse.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, amount, date, category, status, type } = body;
    
    if (!title || !amount || !date || !category || !status || !type) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const [newTransaction] = await db.insert(transactionsTable).values({
      userId,
      title,
      amount: parseFloat(amount),
      date,
      category,
      status,
      type,
    }).returning();

    return NextResponse.json(newTransaction, { status: 201 });
  } catch (error) {
    console.error('Error creating transaction:', error);
    return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
  }
}
