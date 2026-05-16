import { pgTable, serial, text, doublePrecision, timestamp, varchar } from 'drizzle-orm/pg-core';

export const transactions = pgTable('transactions', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 256 }).notNull(),
  title: text('title').notNull(),
  amount: doublePrecision('amount').notNull(),
  date: text('date').notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  status: varchar('status', { length: 50 }).notNull().default('COMPLETED'),
  type: varchar('type', { length: 50 }).notNull(), // 'INCOME' | 'EXPENSE'
  createdAt: timestamp('created_at').defaultNow(),
});

export const budgets = pgTable('budgets', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 256 }).notNull(),
  category: varchar('category', { length: 100 }).notNull(),
  limit: doublePrecision('limit').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

