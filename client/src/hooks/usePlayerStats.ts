import { useState, useEffect } from 'react';

export interface PlayerStats {
  id: string;
  habboUniqueId: string;
  habboUsername: string;
  figureString: string;
  gamesPlayed: number;
  gamesWon: number;
  totalPoints: number;
  currentStreak: number;
  bestStreak: number;
  rank?: number;
  winRate?: number;
  createdAt: string;
  lastPlayedAt?: string;
}

export interface LeaderboardEntry extends PlayerStats {
  rank: number;
  winRate: number;
}

export function usePlayerStats(habboUniqueId: string | null) {
  const [stats, setStats] = useState<PlayerStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!habboUniqueId) {
      setStats(null);
      return;
    }

    const fetchStats = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/stats/player/${habboUniqueId}`);
        
        if (response.status === 404) {
          // Player hasn't played any online games yet
          setStats(null);
          return;
        }

        if (!response.ok) {
          throw new Error('Failed to fetch player stats');
        }

        const playerStats = await response.json();
        setStats(playerStats);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        console.error('Error fetching player stats:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [habboUniqueId]);

  return { stats, loading, error };
}

export function useLeaderboard(limit: number = 10) {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(`/api/stats/leaderboard?limit=${limit}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch leaderboard');
        }

        const data = await response.json();
        setLeaderboard(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
        console.error('Error fetching leaderboard:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, [limit]);

  const refetch = () => {
    setLoading(true);
    setError(null);
    
    fetch(`/api/stats/leaderboard?limit=${limit}`)
      .then(response => {
        if (!response.ok) throw new Error('Failed to fetch leaderboard');
        return response.json();
      })
      .then(data => setLeaderboard(data))
      .catch(err => setError(err instanceof Error ? err.message : 'Unknown error'))
      .finally(() => setLoading(false));
  };

  return { leaderboard, loading, error, refetch };
}