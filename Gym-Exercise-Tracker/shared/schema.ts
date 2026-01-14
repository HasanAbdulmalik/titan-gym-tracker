import { pgTable, text, serial, integer, real, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const workouts = pgTable("workouts", {
  id: serial("id").primaryKey(),
  totalCalories: real("total_calories").notNull(),
  totalSets: integer("total_sets").notNull(),
  durationMinutes: integer("duration_minutes"), // Optional, good for tracking
  createdAt: timestamp("created_at").defaultNow(),
  // Storing entries as JSONB for simplicity since we primarily just display history/summary
  // In a more complex app, we'd normalize this to a separate table
  entries: jsonb("entries").$type<{
    name: string;
    sets: number;
    reps: number;
    calories: number;
  }[]>().notNull(),
});

export const insertWorkoutSchema = createInsertSchema(workouts).omit({ 
  id: true, 
  createdAt: true 
});

export type Workout = typeof workouts.$inferSelect;
export type InsertWorkout = z.infer<typeof insertWorkoutSchema>;
