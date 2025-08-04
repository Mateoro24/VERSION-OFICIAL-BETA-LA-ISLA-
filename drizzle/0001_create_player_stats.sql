-- Migration for player statistics system
-- Only tracks verified Habbo Origins users in online games

CREATE TABLE IF NOT EXISTS "player_stats" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"habbo_unique_id" text NOT NULL,
	"habbo_username" text NOT NULL,
	"figure_string" text NOT NULL,
	"games_played" integer DEFAULT 0 NOT NULL,
	"games_won" integer DEFAULT 0 NOT NULL,
	"total_points" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"last_played_at" timestamp,
	"current_streak" integer DEFAULT 0 NOT NULL,
	"best_streak" integer DEFAULT 0 NOT NULL,
	CONSTRAINT "player_stats_habbo_unique_id_unique" UNIQUE("habbo_unique_id")
);

CREATE TABLE IF NOT EXISTS "game_results" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"game_id" text NOT NULL,
	"habbo_unique_id" text NOT NULL,
	"habbo_username" text NOT NULL,
	"is_winner" boolean NOT NULL,
	"team_color" text NOT NULL,
	"points_earned" integer DEFAULT 0 NOT NULL,
	"total_players" integer NOT NULL,
	"game_duration" integer,
	"created_at" timestamp DEFAULT now() NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS "idx_player_stats_total_points" ON "player_stats" ("total_points" DESC);
CREATE INDEX IF NOT EXISTS "idx_player_stats_games_won" ON "player_stats" ("games_won" DESC);
CREATE INDEX IF NOT EXISTS "idx_game_results_habbo_id" ON "game_results" ("habbo_unique_id");
CREATE INDEX IF NOT EXISTS "idx_game_results_game_id" ON "game_results" ("game_id");