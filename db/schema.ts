import { pgTable, text, integer, boolean } from "drizzle-orm/pg-core";

export const channels = pgTable("channels", {
  id: text("id").primaryKey(),
  channel_number: integer("channel_number").notNull(),
  type: text("type").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  category: text("category").notNull().default("default"),
  is_active: boolean("is_active").notNull().default(true),
});
