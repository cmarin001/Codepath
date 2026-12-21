import {sqliteTable,text,integer} from 'drizzle-orm/sqlite-core'
export const progress=sqliteTable('progress',{
 account:text('account').primaryKey(),
 revision:integer('revision').notNull(),
 payload:text('payload').notNull()
})
