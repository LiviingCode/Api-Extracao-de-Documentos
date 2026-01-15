import { relations } from 'drizzle-orm';
import { boolean, date, timestamp } from 'drizzle-orm/pg-core';
import { jsonb } from 'drizzle-orm/pg-core';
import { uuid } from 'drizzle-orm/pg-core';
import { integer, pgTable, varchar } from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users', {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  name: varchar({ length: 255 }).notNull(),
  password: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
});

export const clientTable = pgTable('clients', {
  id: uuid().primaryKey().defaultRandom(),
  nome: varchar({ length: 255 }).notNull(),
  email: varchar({ length: 255 }).notNull().unique(),
  createdAt: date({ mode: 'date' }).notNull(),
  status: boolean().notNull(),
});

export const documentsTable = pgTable('documents', {
  id: uuid().primaryKey().defaultRandom(),
  clientId: uuid('client_id')
    .references(() => clientTable.id, { onDelete: 'cascade' })
    .notNull(),
  type: varchar({ length: 255 }).notNull(),
  title: varchar({ length: 255 }).notNull(),
  content: jsonb().notNull(),
  createdAt: timestamp().defaultNow().notNull(),
});

export const clientRelations = relations(clientTable, ({ many }) => ({
  documents: many(documentsTable),
}));

export const documentsRelations = relations(documentsTable, ({ one }) => ({
  client: one(clientTable, {
    fields: [documentsTable.clientId],
    references: [clientTable.id],
  }),
}));
