import { eq, desc } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { 
  InsertUser, 
  users, 
  archetypes, 
  dreams, 
  synchronicities, 
  meditations, 
  journal, 
  experiences, 
  locations, 
  chatHistory,
  type Archetype,
  type Dream,
  type Synchronicity,
  type Meditation,
  type JournalEntry,
  type Experience,
  type Location,
  type ChatMessage,
  type InsertArchetype,
  type InsertDream,
  type InsertSynchronicity,
  type InsertMeditation,
  type InsertJournalEntry,
  type InsertExperience,
  type InsertLocation,
  type InsertChatMessage
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// Archetype functions
export async function createArchetype(data: InsertArchetype): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(archetypes).values(data);
}

export async function getUserArchetypes(userId: number): Promise<Archetype[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(archetypes).where(eq(archetypes.userId, userId)).orderBy(desc(archetypes.createdAt));
}

// Dream functions
export async function createDream(data: InsertDream): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(dreams).values(data);
}

export async function getUserDreams(userId: number): Promise<Dream[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(dreams).where(eq(dreams.userId, userId)).orderBy(desc(dreams.createdAt));
}

export async function getDreamById(id: number): Promise<Dream | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(dreams).where(eq(dreams.id, id)).limit(1);
  return result[0];
}

export async function updateDreamInterpretation(id: number, interpretation: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(dreams).set({ interpretation }).where(eq(dreams.id, id));
}

export async function deleteDream(id: number, userId: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(dreams).where(eq(dreams.id, id));
}

// Synchronicity functions
export async function createSynchronicity(data: InsertSynchronicity): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(synchronicities).values(data);
}

export async function getUserSynchronicities(userId: number): Promise<Synchronicity[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(synchronicities).where(eq(synchronicities.userId, userId)).orderBy(desc(synchronicities.createdAt));
}

export async function deleteSynchronicity(id: number, userId: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(synchronicities).where(eq(synchronicities.id, id));
}

// Meditation functions
export async function createMeditation(data: InsertMeditation): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(meditations).values(data);
}

export async function getUserMeditations(userId: number): Promise<Meditation[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(meditations).where(eq(meditations.userId, userId)).orderBy(desc(meditations.completedAt));
}

// Journal functions
export async function createJournalEntry(data: InsertJournalEntry): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(journal).values(data);
}

export async function getUserJournal(userId: number): Promise<JournalEntry[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(journal).where(eq(journal.userId, userId)).orderBy(desc(journal.createdAt));
}

export async function getJournalEntry(id: number): Promise<JournalEntry | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db.select().from(journal).where(eq(journal.id, id)).limit(1);
  return result[0];
}

export async function updateJournalInsights(id: number, insights: string): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.update(journal).set({ insights }).where(eq(journal.id, id));
}

export async function deleteJournalEntry(id: number, userId: number): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.delete(journal).where(eq(journal.id, id));
}

// Experience functions
export async function createExperience(data: InsertExperience): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(experiences).values(data);
}

export async function getRecentExperiences(limit: number = 10): Promise<Experience[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(experiences).orderBy(desc(experiences.createdAt)).limit(limit);
}

// Location functions
export async function createLocation(data: InsertLocation): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(locations).values(data);
}

export async function getAllLocations(): Promise<Location[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(locations).orderBy(desc(locations.createdAt));
}

// Chat history functions
export async function createChatMessage(data: InsertChatMessage): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(chatHistory).values(data);
}

export async function getUserChatHistory(userId: number, limit: number = 50): Promise<ChatMessage[]> {
  const db = await getDb();
  if (!db) return [];
  
  return db.select().from(chatHistory).where(eq(chatHistory.userId, userId)).orderBy(desc(chatHistory.createdAt)).limit(limit);
}
