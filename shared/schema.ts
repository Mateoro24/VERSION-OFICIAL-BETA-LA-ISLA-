import { pgTable, text, serial, integer, boolean, timestamp, uuid } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

// Player statistics table for verified Habbo Origins users
export const playerStats = pgTable("player_stats", {
  id: uuid("id").primaryKey().defaultRandom(),
  habboUniqueId: text("habbo_unique_id").notNull().unique(),
  habboUsername: text("habbo_username").notNull(),
  figureString: text("figure_string").notNull(),
  
  // Game statistics (only from online verified games)
  gamesPlayed: integer("games_played").notNull().default(0),
  gamesWon: integer("games_won").notNull().default(0),
  totalPoints: integer("total_points").notNull().default(0),
  totalExperience: integer("total_experience").notNull().default(0),
  currentLevel: integer("current_level").notNull().default(1),
  averagePoints: integer("average_points").notNull().default(0), // Calculated field for ranking
  
  // Timestamps
  createdAt: timestamp("created_at").notNull().defaultNow(),
  lastPlayedAt: timestamp("last_played_at"),
  
  // Additional stats
  currentStreak: integer("current_streak").notNull().default(0),
  bestStreak: integer("best_streak").notNull().default(0),
});

// Game results table to track individual game outcomes
export const gameResults = pgTable("game_results", {
  id: uuid("id").primaryKey().defaultRandom(),
  gameId: text("game_id").notNull(),
  
  // Player info
  habboUniqueId: text("habbo_unique_id").notNull(),
  habboUsername: text("habbo_username").notNull(),
  
  // Game outcome
  teamPosition: integer("team_position").notNull(), // 1st, 2nd, 3rd, etc.
  teamColor: text("team_color").notNull(),
  pointsEarned: integer("points_earned").notNull().default(0),
  experienceEarned: integer("experience_earned").notNull().default(0),
  
  // Game details
  totalTeams: integer("total_teams").notNull(),
  gameDuration: integer("game_duration"), // in seconds
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type PlayerStats = typeof playerStats.$inferSelect;
export type NewPlayerStats = typeof playerStats.$inferInsert;
export type GameResult = typeof gameResults.$inferSelect;
export type NewGameResult = typeof gameResults.$inferInsert;
