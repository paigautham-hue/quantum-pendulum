import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Archetypes table
export const archetypes = mysqlTable("archetypes", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  results: text("results").notNull(), // JSON string of scores
  primary: varchar("primary", { length: 50 }),
  secondary: varchar("secondary", { length: 50 }),
  shadow: varchar("shadow", { length: 50 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Archetype = typeof archetypes.$inferSelect;
export type InsertArchetype = typeof archetypes.$inferInsert;

// Dreams table
export const dreams = mysqlTable("dreams", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  symbols: text("symbols"), // comma-separated
  emotions: text("emotions"), // comma-separated
  interpretation: text("interpretation"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Dream = typeof dreams.$inferSelect;
export type InsertDream = typeof dreams.$inferInsert;

// Synchronicities table
export const synchronicities = mysqlTable("synchronicities", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  description: text("description").notNull(),
  type: varchar("type", { length: 50 }),
  significance: int("significance"), // 1-5
  date: timestamp("date").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Synchronicity = typeof synchronicities.$inferSelect;
export type InsertSynchronicity = typeof synchronicities.$inferInsert;

// Meditations table
export const meditations = mysqlTable("meditations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  duration: int("duration").notNull(), // minutes
  frequency: varchar("frequency", { length: 50 }),
  type: varchar("type", { length: 100 }),
  completedAt: timestamp("completedAt").defaultNow().notNull(),
});

export type Meditation = typeof meditations.$inferSelect;
export type InsertMeditation = typeof meditations.$inferInsert;

// Journal table
export const journal = mysqlTable("journal", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  title: varchar("title", { length: 255 }),
  content: text("content").notNull(),
  tags: text("tags"), // comma-separated
  insights: text("insights"), // AI-generated
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type JournalEntry = typeof journal.$inferSelect;
export type InsertJournalEntry = typeof journal.$inferInsert;

// Experiences table (for sharing on homepage)
export const experiences = mysqlTable("experiences", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  userName: varchar("userName", { length: 255 }),
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  isAnonymous: int("isAnonymous").default(0).notNull(), // 0 or 1
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Experience = typeof experiences.$inferSelect;
export type InsertExperience = typeof experiences.$inferInsert;

// Locations table (for collective map)
export const locations = mysqlTable("locations", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  lat: varchar("lat", { length: 20 }).notNull(),
  lng: varchar("lng", { length: 20 }).notNull(),
  experienceType: varchar("experienceType", { length: 50 }),
  message: text("message"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Location = typeof locations.$inferSelect;
export type InsertLocation = typeof locations.$inferInsert;

// Chat history table
export const chatHistory = mysqlTable("chat_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  role: varchar("role", { length: 20 }).notNull(), // user, assistant
  content: text("content").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type ChatMessage = typeof chatHistory.$inferSelect;
export type InsertChatMessage = typeof chatHistory.$inferInsert;
