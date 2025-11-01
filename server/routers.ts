import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, protectedProcedure, router } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { invokeLLM } from "./_core/llm";

export const appRouter = router({
  system: systemRouter,
  
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  // Archetype Quiz
  archetypes: router({
    create: protectedProcedure
      .input(z.object({
        results: z.string(), // JSON string of scores
        primary: z.string().optional(),
        secondary: z.string().optional(),
        shadow: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createArchetype({
          userId: ctx.user.id,
          results: input.results,
          primary: input.primary,
          secondary: input.secondary,
          shadow: input.shadow,
        });
        return { success: true };
      }),
    
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return db.getUserArchetypes(ctx.user.id);
      }),
    
    getLatest: protectedProcedure
      .query(async ({ ctx }) => {
        const results = await db.getUserArchetypes(ctx.user.id);
        return results[0] || null;
      }),
  }),

  // Dream Journal
  dreams: router({
    create: protectedProcedure
      .input(z.object({
        title: z.string(),
        content: z.string(),
        symbols: z.string().optional(),
        emotions: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createDream({
          userId: ctx.user.id,
          title: input.title,
          content: input.content,
          symbols: input.symbols || null,
          emotions: input.emotions || null,
          interpretation: null,
        });
        return { success: true };
      }),
    
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return db.getUserDreams(ctx.user.id);
      }),
    
    getInterpretation: protectedProcedure
      .input(z.object({ dreamId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const dream = await db.getDreamById(input.dreamId);
        if (!dream) throw new Error("Dream not found");
        if (dream.userId !== ctx.user.id) throw new Error("Unauthorized");
        
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are a Jungian dream analyst. Interpret dreams through the lens of archetypes, symbols, shadow work, and the collective unconscious. Provide insightful, compassionate analysis."
            },
            {
              role: "user",
              content: `Dream title: ${dream.title}\n\nDream content: ${dream.content}\n\nSymbols: ${dream.symbols || 'None specified'}\n\nEmotions: ${dream.emotions || 'None specified'}\n\nProvide a Jungian interpretation of this dream.`
            }
          ]
        });

        const interpretation = typeof response.choices[0].message.content === 'string' 
          ? response.choices[0].message.content 
          : JSON.stringify(response.choices[0].message.content);
        await db.updateDreamInterpretation(input.dreamId, interpretation);
        return { interpretation };
      }),
    
    delete: protectedProcedure
      .input(z.object({ dreamId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.deleteDream(input.dreamId, ctx.user.id);
        return { success: true };
      }),
  }),

  // Synchronicity Tracker
  synchronicities: router({
    create: protectedProcedure
      .input(z.object({
        description: z.string(),
        type: z.string().optional(),
        significance: z.number().min(1).max(5).optional(),
        date: z.date(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createSynchronicity({
          userId: ctx.user.id,
          description: input.description,
          type: input.type || null,
          significance: input.significance || null,
          date: input.date,
        });
        return { success: true };
      }),
    
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return db.getUserSynchronicities(ctx.user.id);
      }),
    
    delete: protectedProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.deleteSynchronicity(input.id, ctx.user.id);
        return { success: true };
      }),
  }),

  // Meditation Timer
  meditations: router({
    create: protectedProcedure
      .input(z.object({
        duration: z.number(),
        frequency: z.string().optional(),
        type: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createMeditation({
          userId: ctx.user.id,
          duration: input.duration,
          frequency: input.frequency || null,
          type: input.type || null,
        });
        return { success: true };
      }),
    
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return db.getUserMeditations(ctx.user.id);
      }),
  }),

  // Consciousness Journal
  journal: router({
    create: protectedProcedure
      .input(z.object({
        title: z.string().optional(),
        content: z.string(),
        tags: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createJournalEntry({
          userId: ctx.user.id,
          title: input.title || null,
          content: input.content,
          tags: input.tags || null,
          insights: null,
        });
        return { success: true };
      }),
    
    list: protectedProcedure
      .query(async ({ ctx }) => {
        return db.getUserJournal(ctx.user.id);
      }),
    
    getInsights: protectedProcedure
      .input(z.object({ entryId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const entry = await db.getJournalEntry(input.entryId);
        if (!entry) throw new Error("Entry not found");
        if (entry.userId !== ctx.user.id) throw new Error("Unauthorized");
        
        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are a consciousness coach. Analyze journal entries for patterns, themes, growth opportunities, and insights about the person's consciousness evolution."
            },
            {
              role: "user",
              content: `Journal entry: ${entry.content}\n\nProvide insights and observations.`
            }
          ]
        });

        const insights = typeof response.choices[0].message.content === 'string' 
          ? response.choices[0].message.content 
          : JSON.stringify(response.choices[0].message.content);
        await db.updateJournalInsights(input.entryId, insights);
        return { insights };
      }),
    
    delete: protectedProcedure
      .input(z.object({ entryId: z.number() }))
      .mutation(async ({ ctx, input }) => {
        await db.deleteJournalEntry(input.entryId, ctx.user.id);
        return { success: true };
      }),
  }),

  // Experiences (for sharing on homepage)
  experiences: router({
    create: protectedProcedure
      .input(z.object({
        title: z.string(),
        content: z.string(),
        category: z.string(),
        isAnonymous: z.boolean(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createExperience({
          userId: input.isAnonymous ? null : ctx.user.id,
          userName: input.isAnonymous ? null : ctx.user.name || 'Anonymous',
          title: input.title,
          content: input.content,
          category: input.category,
          isAnonymous: input.isAnonymous ? 1 : 0,
        });
        return { success: true };
      }),
    
    list: publicProcedure
      .query(async () => {
        return db.getRecentExperiences(10);
      }),
  }),

  // Collective Map
  locations: router({
    create: protectedProcedure
      .input(z.object({
        lat: z.string(),
        lng: z.string(),
        experienceType: z.string().optional(),
        message: z.string().optional(),
      }))
      .mutation(async ({ ctx, input }) => {
        await db.createLocation({
          userId: ctx.user.id,
          lat: input.lat,
          lng: input.lng,
          experienceType: input.experienceType || null,
          message: input.message || null,
        });
        return { success: true };
      }),
    
    list: publicProcedure
      .query(async () => {
        return db.getAllLocations();
      }),
  }),

  // AI Oracle Chat
  ai: router({
    chat: publicProcedure
      .input(z.object({
        message: z.string(),
        conversationHistory: z.array(z.object({
          role: z.enum(['user', 'assistant']),
          content: z.string()
        }))
      }))
      .mutation(async ({ input }) => {
        const messages = [
          {
            role: "system" as const,
            content: "You are the AI Oracle—an expert on Carl Jung's collective unconscious, quantum consciousness theories, synchronicity, archetypes, ancient wisdom traditions (Vedic, Buddhist, Taoist, Hermetic), and the nature of time and reality. Provide insightful, compassionate, and thought-provoking responses. Help users explore their consciousness journey."
          },
          ...input.conversationHistory.map(msg => ({
            role: msg.role as 'user' | 'assistant',
            content: msg.content
          })),
          {
            role: "user" as const,
            content: input.message
          }
        ];

        const response = await invokeLLM({ messages });
        return { response: response.choices[0].message.content };
      }),
  }),

  // Dashboard
  dashboard: router({
    getInsights: protectedProcedure
      .query(async ({ ctx }) => {
        // Get stored insights from chat history or similar
        const chatHistory = await db.getUserChatHistory(ctx.user.id);
        const latestInsight = chatHistory.find(c => c.role === 'assistant' && c.content.includes('consciousness journey'));
        return latestInsight?.content || null;
      }),
    
    generateInsights: protectedProcedure
      .mutation(async ({ ctx }) => {
        const dreams = await db.getUserDreams(ctx.user.id);
        const synchronicities = await db.getUserSynchronicities(ctx.user.id);
        const journalEntries = await db.getUserJournal(ctx.user.id);
        const archetypes = await db.getUserArchetypes(ctx.user.id);
        const meditations = await db.getUserMeditations(ctx.user.id);

        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are a consciousness evolution analyst. Synthesize all user data to provide comprehensive insights about their journey, patterns, growth areas, and archetype themes. Be specific and personalized."
            },
            {
              role: "user",
              content: `User has recorded:\n- ${dreams.length} dreams\n- ${synchronicities.length} synchronicities\n- ${journalEntries.length} journal entries\n- ${meditations.length} meditation sessions\n\nArchetype profile: ${archetypes.length > 0 ? JSON.stringify(archetypes[0]) : 'Not yet determined'}\n\nRecent dreams: ${dreams.slice(0, 3).map(d => d.content).join('\n\n')}\n\nRecent synchronicities: ${synchronicities.slice(0, 3).map(s => s.description).join('\n\n')}\n\nProvide comprehensive insights about their consciousness journey.`
            }
          ]
        });

        const insights = response.choices[0].message.content;
        const insightsText = typeof insights === 'string' ? insights : JSON.stringify(insights);
        
        // Store insights in chat history
        await db.createChatMessage({
          userId: ctx.user.id,
          role: 'assistant',
          content: insightsText,
        });

        return insights;
      }),
  }),

  // Dashboard Insights
  insights: router({
    generateDashboard: protectedProcedure
      .query(async ({ ctx }) => {
        const dreams = await db.getUserDreams(ctx.user.id);
        const synchronicities = await db.getUserSynchronicities(ctx.user.id);
        const journalEntries = await db.getUserJournal(ctx.user.id);
        const archetypes = await db.getUserArchetypes(ctx.user.id);

        const response = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are a consciousness evolution analyst. Synthesize all user data to provide comprehensive insights about their journey, patterns, growth areas, and archetype themes."
            },
            {
              role: "user",
              content: `User has recorded:\n- ${dreams.length} dreams\n- ${synchronicities.length} synchronicities\n- ${journalEntries.length} journal entries\n\nArchetype profile: ${archetypes.length > 0 ? JSON.stringify(archetypes[0]) : 'Not yet determined'}\n\nRecent dreams: ${dreams.slice(0, 3).map(d => d.content).join('\n\n')}\n\nProvide comprehensive insights about their consciousness journey.`
            }
          ]
        });

        return response.choices[0].message.content;
      }),
  }),
});

export type AppRouter = typeof appRouter;
