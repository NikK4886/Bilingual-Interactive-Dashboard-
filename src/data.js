export const games = [
  { game: 1, date: '2024-10-23', opponent: 'Cleveland Cavaliers', shortOpponent: 'CLE', venue: 'home', raptors: 106, opponentScore: 136 },
  { game: 2, date: '2024-10-25', opponent: 'Philadelphia 76ers', shortOpponent: 'PHI', venue: 'home', raptors: 115, opponentScore: 107 },
  { game: 3, date: '2024-10-26', opponent: 'Minnesota Timberwolves', shortOpponent: 'MIN', venue: 'away', raptors: 101, opponentScore: 112 },
  { game: 4, date: '2024-10-28', opponent: 'Denver Nuggets', shortOpponent: 'DEN', venue: 'home', raptors: 125, opponentScore: 127 },
  { game: 5, date: '2024-10-30', opponent: 'Charlotte Hornets', shortOpponent: 'CHA', venue: 'away', raptors: 133, opponentScore: 138 },
  { game: 6, date: '2024-11-01', opponent: 'Los Angeles Lakers', shortOpponent: 'LAL', venue: 'home', raptors: 125, opponentScore: 131 },
  { game: 7, date: '2024-11-02', opponent: 'Sacramento Kings', shortOpponent: 'SAC', venue: 'home', raptors: 131, opponentScore: 128 },
  { game: 8, date: '2024-11-04', opponent: 'Denver Nuggets', shortOpponent: 'DEN', venue: 'away', raptors: 119, opponentScore: 121 },
  { game: 9, date: '2024-11-06', opponent: 'Sacramento Kings', shortOpponent: 'SAC', venue: 'away', raptors: 107, opponentScore: 122 },
  { game: 10, date: '2024-11-09', opponent: 'LA Clippers', shortOpponent: 'LAC', venue: 'away', raptors: 103, opponentScore: 105 },
  { game: 11, date: '2024-11-10', opponent: 'Los Angeles Lakers', shortOpponent: 'LAL', venue: 'away', raptors: 103, opponentScore: 123 },
  { game: 12, date: '2024-11-12', opponent: 'Milwaukee Bucks', shortOpponent: 'MIL', venue: 'away', raptors: 85, opponentScore: 99 },
  { game: 13, date: '2024-11-15', opponent: 'Detroit Pistons', shortOpponent: 'DET', venue: 'home', raptors: 95, opponentScore: 99 },
  { game: 14, date: '2024-11-16', opponent: 'Boston Celtics', shortOpponent: 'BOS', venue: 'away', raptors: 123, opponentScore: 126 },
  { game: 15, date: '2024-11-18', opponent: 'Indiana Pacers', shortOpponent: 'IND', venue: 'home', raptors: 130, opponentScore: 119 },
  { game: 16, date: '2024-11-21', opponent: 'Minnesota Timberwolves', shortOpponent: 'MIN', venue: 'home', raptors: 110, opponentScore: 105 },
  { game: 17, date: '2024-11-24', opponent: 'Cleveland Cavaliers', shortOpponent: 'CLE', venue: 'away', raptors: 108, opponentScore: 122 },
  { game: 18, date: '2024-11-25', opponent: 'Detroit Pistons', shortOpponent: 'DET', venue: 'away', raptors: 100, opponentScore: 102 },
  { game: 19, date: '2024-11-27', opponent: 'New Orleans Pelicans', shortOpponent: 'NOP', venue: 'away', raptors: 119, opponentScore: 93 },
  { game: 20, date: '2024-11-29', opponent: 'Miami Heat', shortOpponent: 'MIA', venue: 'away', raptors: 111, opponentScore: 121 },
  { game: 21, date: '2024-12-01', opponent: 'Miami Heat', shortOpponent: 'MIA', venue: 'home', raptors: 119, opponentScore: 116 },
  { game: 22, date: '2024-12-03', opponent: 'Indiana Pacers', shortOpponent: 'IND', venue: 'home', raptors: 122, opponentScore: 111 },
  { game: 23, date: '2024-12-05', opponent: 'Oklahoma City Thunder', shortOpponent: 'OKC', venue: 'home', raptors: 92, opponentScore: 129 },
  { game: 24, date: '2024-12-07', opponent: 'Dallas Mavericks', shortOpponent: 'DAL', venue: 'home', raptors: 118, opponentScore: 125 },
  { game: 25, date: '2024-12-09', opponent: 'New York Knicks', shortOpponent: 'NYK', venue: 'home', raptors: 108, opponentScore: 113 },
  { game: 26, date: '2024-12-12', opponent: 'Miami Heat', shortOpponent: 'MIA', venue: 'away', raptors: 104, opponentScore: 114 },
  { game: 27, date: '2024-12-16', opponent: 'Chicago Bulls', shortOpponent: 'CHI', venue: 'home', raptors: 121, opponentScore: 122 },
  { game: 28, date: '2024-12-19', opponent: 'Brooklyn Nets', shortOpponent: 'BKN', venue: 'home', raptors: 94, opponentScore: 101 },
  { game: 29, date: '2024-12-22', opponent: 'Houston Rockets', shortOpponent: 'HOU', venue: 'home', raptors: 110, opponentScore: 114 },
  { game: 30, date: '2024-12-23', opponent: 'New York Knicks', shortOpponent: 'NYK', venue: 'away', raptors: 125, opponentScore: 139 },
  { game: 31, date: '2024-12-26', opponent: 'Memphis Grizzlies', shortOpponent: 'MEM', venue: 'away', raptors: 126, opponentScore: 155 },
  { game: 32, date: '2024-12-29', opponent: 'Atlanta Hawks', shortOpponent: 'ATL', venue: 'home', raptors: 107, opponentScore: 136 },
  { game: 33, date: '2024-12-31', opponent: 'Boston Celtics', shortOpponent: 'BOS', venue: 'away', raptors: 71, opponentScore: 125 },
].map((game) => ({
  ...game,
  margin: game.raptors - game.opponentScore,
  result: game.raptors > game.opponentScore ? 'W' : 'L',
}));

export const players = [
  { name: 'Scottie Barnes', position: 'PF', games: 65, starts: 65, minutes: 32.8, fg: 7.3, fga: 16.4, ft: 3.5, fta: 4.6, rebounds: 7.7, assists: 5.8, steals: 1.4, blocks: 1.0, turnovers: 2.8, points: 19.3 },
  { name: 'RJ Barrett', position: 'SF', games: 58, starts: 58, minutes: 32.2, fg: 7.9, fga: 16.9, ft: 3.4, fta: 5.4, rebounds: 6.3, assists: 5.4, steals: 0.8, blocks: 0.3, turnovers: 2.8, points: 21.1 },
  { name: 'Jakob Poeltl', position: 'C', games: 57, starts: 56, minutes: 29.6, fg: 6.4, fga: 10.2, ft: 1.7, fta: 2.5, rebounds: 9.6, assists: 2.8, steals: 1.2, blocks: 1.2, turnovers: 1.9, points: 14.5 },
  { name: 'Gradey Dick', position: 'SG', games: 54, starts: 54, minutes: 29.4, fg: 4.9, fga: 12.0, ft: 2.5, fta: 2.9, rebounds: 3.6, assists: 1.8, steals: 0.9, blocks: 0.2, turnovers: 1.5, points: 14.4 },
  { name: 'Immanuel Quickley', position: 'PG', games: 33, starts: 33, minutes: 27.8, fg: 5.6, fga: 13.3, ft: 3.4, fta: 3.9, rebounds: 3.5, assists: 5.8, steals: 0.7, blocks: 0.1, turnovers: 1.8, points: 17.1 },
  { name: 'Ochai Agbaji', position: 'SG', games: 64, starts: 45, minutes: 27.2, fg: 4.2, fga: 8.3, ft: 0.5, fta: 0.8, rebounds: 3.8, assists: 1.5, steals: 0.9, blocks: 0.5, turnovers: 0.8, points: 10.4 },
  { name: 'Ja\'Kobe Walter', position: 'SG', games: 52, starts: 18, minutes: 21.2, fg: 3.1, fga: 7.6, ft: 1.3, fta: 1.6, rebounds: 3.1, assists: 1.6, steals: 0.8, blocks: 0.2, turnovers: 1.0, points: 8.6 },
  { name: 'Jonathan Mogbo', position: 'PF', games: 63, starts: 18, minutes: 20.4, fg: 2.5, fga: 5.7, ft: 1.0, fta: 1.3, rebounds: 4.9, assists: 2.3, steals: 0.9, blocks: 0.5, turnovers: 1.1, points: 6.2 },
  { name: 'Jamal Shead', position: 'PG', games: 75, starts: 11, minutes: 19.6, fg: 2.7, fga: 6.7, ft: 0.7, fta: 0.9, rebounds: 1.5, assists: 4.2, steals: 0.8, blocks: 0.1, turnovers: 1.6, points: 7.1 },
  { name: 'Jamison Battle', position: 'SF', games: 59, starts: 10, minutes: 17.7, fg: 2.5, fga: 5.9, ft: 0.3, fta: 0.3, rebounds: 2.7, assists: 0.9, steals: 0.3, blocks: 0.2, turnovers: 0.5, points: 7.1 },
].map((player) => ({
  ...player,
  role: player.starts / player.games >= 0.5 ? 'starter' : 'bench',
  efficiency: Number((
    player.points + player.rebounds + player.assists + player.steals + player.blocks
    - (player.fga - player.fg)
    - (player.fta - player.ft)
    - player.turnovers
  ).toFixed(1)),
}));
