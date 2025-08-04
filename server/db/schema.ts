import { pgTable, text, integer, timestamp, boolean, uuid } from "drizzle-orm/pg-core";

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
  isWinner: boolean("is_winner").notNull(),
  teamColor: text("team_color").notNull(),
  pointsEarned: integer("points_earned").notNull().default(0),
  
  // Game details
  totalPlayers: integer("total_players").notNull(),
  gameDuration: integer("game_duration"), // in seconds
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type PlayerStats = typeof playerStats.$inferSelect;
export type NewPlayerStats = typeof playerStats.$inferInsert;
export type GameResult = typeof gameResults.$inferSelect;
export type NewGameResult = typeof gameResults.$inferInsert;