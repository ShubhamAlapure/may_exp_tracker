import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { transactions as transactionsTable, budgets as budgetsTable } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { auth } from '@clerk/nextjs/server';

export async function GET() {
  try {
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [transactions, userBudgets] = await Promise.all([
      db.query.transactions.findMany({
        where: eq(transactionsTable.userId, userId),
      }),
      db.query.budgets.findMany({
        where: eq(budgetsTable.userId, userId),
      })
    ]);

    const budgetLimits = userBudgets.reduce((acc, b) => {
      acc[b.category] = b.limit;
      return acc;
    }, {} as Record<string, number>);

    
    let totalBalance = 0;
    let totalIncome = 0;
    let totalExpense = 0;
    
    const allocations: Record<string, number> = {};

    transactions.forEach(tx => {
      if (tx.type === 'INCOME') {
        totalIncome += tx.amount;
        totalBalance += tx.amount;
      } else {
        totalExpense += tx.amount;
        totalBalance -= tx.amount;
        
        // Calculate allocations for expenses
        if (allocations[tx.category]) {
          allocations[tx.category] += tx.amount;
        } else {
          allocations[tx.category] = tx.amount;
        }
      }
    });

    return NextResponse.json({
      totalBalance,
      totalIncome,
      totalExpense,
      allocations,
      budgetLimits
    });
  } catch (error) {
    console.error('Error fetching dashboard summary:', error);
    return NextResponse.json({ error: 'Failed to fetch dashboard summary' }, { status: 500 });
  }
}
