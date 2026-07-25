import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts';
import { games, players } from './data.js';

const translations = {
  en: {
    languageName: 'English',
    switchLanguage: 'Passer au français',
    skip: 'Skip to dashboard content',
    eyebrow: '2024–25 regular season',
    title: 'Toronto Raptors Performance Dashboard',
    subtitle: 'Explore a 33-game scoring sample and compare player production using per-game statistics.',
    dataScope: 'Data scope',
    scopeValue: 'Games 1–33 + full-season player averages',
    gamesShown: 'games shown',
    selectedRecord: 'Selected record',
    avgPoints: 'Average points',
    avgMargin: 'Average margin',
    topEfficiency: 'Top efficiency',
    wins: 'wins',
    losses: 'losses',
    points: 'Points',
    game: 'Game',
    games: 'Games',
    opponent: 'Opponent',
    raptors: 'Raptors',
    date: 'Date',
    result: 'Result',
    home: 'Home',
    away: 'Away',
    all: 'All',
    both: 'Both teams',
    venue: 'Venue',
    series: 'Lines shown',
    range: 'Game range',
    last5: 'Last 5',
    last10: 'Last 10',
    last20: 'Last 20',
    allGames: 'All 33',
    scoringTitle: 'Team scoring across games',
    scoringDescription: 'Compare Toronto’s points with its opponent for the selected games. Filters update the chart and summary cards.',
    scoringContext: 'How to read it',
    scoringContextText: 'Each point represents one game. A Raptors line above the opponent line indicates a win.',
    noGames: 'No games match these filters. Try a different venue or range.',
    noPlayers: 'No players match these filters. Lower the minimum-games value or select another roster group.',
    efficiencyTitle: 'Player efficiency per game',
    efficiencyDescription: 'Each point is one Raptors player. The horizontal axis shows games played, while the vertical axis shows the selected per-game metric.',
    efficiencyContextText: 'Players farther right appeared in more games. Players higher on the chart produced more of the selected metric per game.',
    metric: 'Metric',
    efficiency: 'Efficiency',
    rebounds: 'Rebounds',
    assists: 'Assists',
    roster: 'Roster group',
    starters: 'Starters',
    bench: 'Bench',
    minimumGames: 'Minimum games played',
    position: 'Position',
    role: 'Role',
    starter: 'Starter',
    benchPlayer: 'Bench',
    minutes: 'Minutes per game',
    methodology: 'Methodology and data',
    methodologyText: 'Efficiency is a simple box-score measure: PTS + REB + AST + STL + BLK − missed FG − missed FT − TOV. It is not the NBA’s advanced PER statistic.',
    sourceText: 'Game results are a manually selected sample of the first 33 Toronto games. Player values are 2024–25 regular-season per-game averages.',
    gameSource: 'Game-results source',
    playerSource: 'Player-statistics source',
    accessibility: 'Accessibility',
    accessibilityText: 'The dashboard supports keyboard navigation, high-contrast focus states, responsive layouts, reduced-motion preferences and bilingual chart labels.',
    disclaimer: 'Student project. Not affiliated with the Toronto Raptors or the NBA.',
    filteredTable: 'Accessible data summary',
    showTable: 'Show data table',
    hideTable: 'Hide data table',
    player: 'Player',
    value: 'Value',
  },
  fr: {
    languageName: 'Français',
    switchLanguage: 'Switch to English',
    skip: 'Aller au contenu du tableau de bord',
    eyebrow: 'Saison régulière 2024–2025',
    title: 'Tableau de bord des performances des Raptors de Toronto',
    subtitle: 'Explorez un échantillon de 33 matchs et comparez la production des joueurs à l’aide de statistiques par match.',
    dataScope: 'Portée des données',
    scopeValue: 'Matchs 1 à 33 + moyennes des joueurs pour la saison',
    gamesShown: 'matchs affichés',
    selectedRecord: 'Bilan sélectionné',
    avgPoints: 'Points moyens',
    avgMargin: 'Marge moyenne',
    topEfficiency: 'Meilleure efficacité',
    wins: 'victoires',
    losses: 'défaites',
    points: 'Points',
    game: 'Match',
    games: 'Matchs',
    opponent: 'Adversaire',
    raptors: 'Raptors',
    date: 'Date',
    result: 'Résultat',
    home: 'Domicile',
    away: 'Extérieur',
    all: 'Tous',
    both: 'Les deux équipes',
    venue: 'Lieu',
    series: 'Lignes affichées',
    range: 'Plage de matchs',
    last5: '5 derniers',
    last10: '10 derniers',
    last20: '20 derniers',
    allGames: 'Les 33 matchs',
    scoringTitle: 'Pointage de l’équipe par match',
    scoringDescription: 'Comparez les points de Toronto à ceux de son adversaire pour les matchs sélectionnés. Les filtres mettent à jour le graphique et les indicateurs.',
    scoringContext: 'Comment le lire',
    scoringContextText: 'Chaque point représente un match. Lorsque la ligne des Raptors est au-dessus de celle de l’adversaire, Toronto a gagné.',
    noGames: 'Aucun match ne correspond à ces filtres. Essayez un autre lieu ou une autre plage.',
    noPlayers: 'Aucun joueur ne correspond à ces filtres. Réduisez le nombre minimal de matchs ou choisissez un autre groupe.',
    efficiencyTitle: 'Efficacité des joueurs par match',
    efficiencyDescription: 'Chaque point représente un joueur des Raptors. L’axe horizontal indique les matchs joués et l’axe vertical indique la statistique par match choisie.',
    efficiencyContextText: 'Les joueurs plus à droite ont participé à plus de matchs. Les joueurs plus haut ont produit davantage de la statistique choisie par match.',
    metric: 'Statistique',
    efficiency: 'Efficacité',
    rebounds: 'Rebonds',
    assists: 'Passes décisives',
    roster: 'Groupe de joueurs',
    starters: 'Titulaires',
    bench: 'Remplaçants',
    minimumGames: 'Nombre minimal de matchs joués',
    position: 'Position',
    role: 'Rôle',
    starter: 'Titulaire',
    benchPlayer: 'Remplaçant',
    minutes: 'Minutes par match',
    methodology: 'Méthode et données',
    methodologyText: 'L’efficacité est une mesure simple : PTS + REB + AST + STL + BLK − tirs ratés − lancers francs ratés − pertes de balle. Il ne s’agit pas du PER avancé de la NBA.',
    sourceText: 'Les résultats sont un échantillon manuel des 33 premiers matchs de Toronto. Les valeurs des joueurs sont les moyennes par match de la saison régulière 2024–2025.',
    gameSource: 'Source des résultats',
    playerSource: 'Source des statistiques des joueurs',
    accessibility: 'Accessibilité',
    accessibilityText: 'Le tableau de bord prend en charge le clavier, les états de mise au point contrastés, les mises en page adaptatives, la réduction des animations et les étiquettes bilingues.',
    disclaimer: 'Projet étudiant. Non affilié aux Raptors de Toronto ni à la NBA.',
    filteredTable: 'Résumé accessible des données',
    showTable: 'Afficher le tableau de données',
    hideTable: 'Masquer le tableau de données',
    player: 'Joueur',
    value: 'Valeur',
  },
};

const metricKeys = ['efficiency', 'points', 'rebounds', 'assists'];

function BasketballMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="27" className="ball-fill" />
      <path d="M18 11c6 13 9 27 10 42M32 5c-2 17-2 35 0 54M46 11c-6 13-9 27-10 42M6 29c17 2 35 2 52 0M9 43c15-5 31-5 46 0" className="ball-lines" />
    </svg>
  );
}

function SelectControl({ id, label, value, onChange, children }) {
  return (
    <label className="control" htmlFor={id}>
      <span>{label}</span>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {children}
      </select>
    </label>
  );
}

function SummaryCard({ label, value, detail }) {
  return (
    <article className="summary-card">
      <p>{label}</p>
      <strong>{value}</strong>
      {detail && <span>{detail}</span>}
    </article>
  );
}

function GameTooltip({ active, payload, locale, t }) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  const formatter = new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' });
  return (
    <div className="chart-tooltip">
      <strong>{t.game} {data.game}: {data.shortOpponent}</strong>
      <span>{formatter.format(new Date(`${data.date}T12:00:00`))} · {data.venue === 'home' ? t.home : t.away}</span>
      <span>{t.raptors}: {data.raptors}</span>
      <span>{t.opponent}: {data.opponentScore}</span>
      <span>{t.result}: {data.result}</span>
    </div>
  );
}

function PlayerTooltip({ active, payload, metric, t, numberFormatter }) {
  if (!active || !payload?.length) return null;
  const data = payload[0].payload;
  return (
    <div className="chart-tooltip">
      <strong>{data.name}</strong>
      <span>{t.position}: {data.position}</span>
      <span>{t.games}: {data.games}</span>
      <span>{t[metric]}: {numberFormatter.format(data.metricValue)}</span>
      <span>{t.minutes}: {numberFormatter.format(data.minutes)}</span>
      <span>{t.role}: {data.role === 'starter' ? t.starter : t.benchPlayer}</span>
    </div>
  );
}

function App() {
  const [language, setLanguage] = useState('en');
  const [gameRange, setGameRange] = useState('10');
  const [venue, setVenue] = useState('all');
  const [series, setSeries] = useState('both');
  const [metric, setMetric] = useState('efficiency');
  const [roster, setRoster] = useState('all');
  const [minimumGames, setMinimumGames] = useState(20);
  const [showGameTable, setShowGameTable] = useState(false);
  const [showPlayerTable, setShowPlayerTable] = useState(false);

  const t = translations[language];
  const locale = language === 'fr' ? 'fr-CA' : 'en-CA';
  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(locale, { maximumFractionDigits: 1, minimumFractionDigits: 0 }),
    [locale],
  );
  const dateFormatter = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric' }),
    [locale],
  );

  const filteredGames = useMemo(() => {
    const venueGames = venue === 'all' ? games : games.filter((game) => game.venue === venue);
    if (gameRange === 'all') return venueGames;
    return venueGames.slice(-Number(gameRange));
  }, [gameRange, venue]);

  const gameStats = useMemo(() => {
    if (!filteredGames.length) return { wins: 0, losses: 0, avgPoints: 0, avgMargin: 0 };
    const wins = filteredGames.filter((game) => game.result === 'W').length;
    const avgPoints = filteredGames.reduce((sum, game) => sum + game.raptors, 0) / filteredGames.length;
    const avgMargin = filteredGames.reduce((sum, game) => sum + game.margin, 0) / filteredGames.length;
    return {
      wins,
      losses: filteredGames.length - wins,
      avgPoints,
      avgMargin,
    };
  }, [filteredGames]);

  const filteredPlayers = useMemo(() => players
    .filter((player) => roster === 'all' || player.role === roster)
    .filter((player) => player.games >= minimumGames)
    .map((player) => ({ ...player, metricValue: player[metric] })), [metric, minimumGames, roster]);

  const topEfficiencyPlayer = useMemo(() => [...players].sort((a, b) => b.efficiency - a.efficiency)[0], []);

  const gameChartData = filteredGames.map((game) => ({
    ...game,
    gameLabel: `G${game.game}`,
  }));

  const metricLabel = t[metric];

  const updateLanguage = () => {
    const next = language === 'en' ? 'fr' : 'en';
    setLanguage(next);
    document.documentElement.lang = next;
    document.title = next === 'fr'
      ? 'Tableau de bord des Raptors'
      : 'Raptors Performance Dashboard';
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#dashboard-main">{t.skip}</a>

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={t.title}>
            <BasketballMark />
            <span>TORONTO<br /><strong>RAPTORS</strong></span>
          </a>
          <button className="language-button" type="button" onClick={updateLanguage} aria-label={t.switchLanguage}>
            <span aria-hidden="true">文</span>
            {language === 'en' ? 'FR' : 'EN'}
          </button>
        </div>
      </header>

      <main id="dashboard-main">
        <section className="hero" id="top">
          <div className="hero-content">
            <div>
              <p className="eyebrow">{t.eyebrow}</p>
              <h1>{t.title}</h1>
              <p className="hero-copy">{t.subtitle}</p>
            </div>
            <aside className="scope-card" aria-label={t.dataScope}>
              <span>{t.dataScope}</span>
              <strong>{t.scopeValue}</strong>
              <small>{games.length} {t.gamesShown}</small>
            </aside>
          </div>
        </section>

        <section className="dashboard-section summary-grid" aria-label="Dashboard summary">
          <SummaryCard
            label={t.selectedRecord}
            value={`${gameStats.wins}–${gameStats.losses}`}
            detail={`${gameStats.wins} ${t.wins} · ${gameStats.losses} ${t.losses}`}
          />
          <SummaryCard label={t.avgPoints} value={numberFormatter.format(gameStats.avgPoints)} detail={t.points} />
          <SummaryCard
            label={t.avgMargin}
            value={`${gameStats.avgMargin > 0 ? '+' : ''}${numberFormatter.format(gameStats.avgMargin)}`}
            detail={t.points}
          />
          <SummaryCard label={t.topEfficiency} value={topEfficiencyPlayer.name} detail={`${numberFormatter.format(topEfficiencyPlayer.efficiency)} ${t.efficiency}`} />
        </section>

        <section className="dashboard-section chart-card" aria-labelledby="scoring-heading">
          <div className="chart-header">
            <div>
              <p className="section-number">01</p>
              <h2 id="scoring-heading">{t.scoringTitle}</h2>
              <p>{t.scoringDescription}</p>
            </div>
            <div className="context-note">
              <strong>{t.scoringContext}</strong>
              <span>{t.scoringContextText}</span>
            </div>
          </div>

          <div className="controls-row" aria-label={`${t.scoringTitle} filters`}>
            <SelectControl id="game-range" label={t.range} value={gameRange} onChange={setGameRange}>
              <option value="5">{t.last5}</option>
              <option value="10">{t.last10}</option>
              <option value="20">{t.last20}</option>
              <option value="all">{t.allGames}</option>
            </SelectControl>
            <SelectControl id="venue" label={t.venue} value={venue} onChange={setVenue}>
              <option value="all">{t.all}</option>
              <option value="home">{t.home}</option>
              <option value="away">{t.away}</option>
            </SelectControl>
            <SelectControl id="series" label={t.series} value={series} onChange={setSeries}>
              <option value="both">{t.both}</option>
              <option value="raptors">{t.raptors}</option>
              <option value="opponent">{t.opponent}</option>
            </SelectControl>
          </div>

          <div className="chart-area" role="img" aria-label={`${t.scoringTitle}. ${filteredGames.length} ${t.gamesShown}.`}>
            {filteredGames.length ? (
              <ResponsiveContainer width="100%" height={390}>
                <LineChart data={gameChartData} margin={{ top: 16, right: 20, left: 2, bottom: 12 }}>
                  <CartesianGrid strokeDasharray="4 8" vertical={false} />
                  <XAxis dataKey="gameLabel" tickMargin={10} minTickGap={18} />
                  <YAxis domain={['dataMin - 8', 'dataMax + 8']} tickMargin={8} label={{ value: t.points, angle: -90, position: 'insideLeft' }} />
                  <Tooltip content={<GameTooltip locale={locale} t={t} />} />
                  <Legend verticalAlign="top" height={42} />
                  {(series === 'both' || series === 'raptors') && (
                    <Line type="linear" dataKey="raptors" name={t.raptors} stroke="var(--raptors-red)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 7 }} />
                  )}
                  {(series === 'both' || series === 'opponent') && (
                    <Line type="linear" dataKey="opponentScore" name={t.opponent} stroke="var(--opponent-line)" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 6 }} />
                  )}
                </LineChart>
              </ResponsiveContainer>
            ) : <p className="empty-state">{t.noGames}</p>}
          </div>

          <button className="table-toggle" type="button" onClick={() => setShowGameTable((value) => !value)} aria-expanded={showGameTable}>
            {showGameTable ? t.hideTable : t.showTable}
          </button>
          {showGameTable && (
            <div className="table-wrap">
              <table>
                <caption>{t.filteredTable}</caption>
                <thead><tr><th>{t.game}</th><th>{t.date}</th><th>{t.opponent}</th><th>{t.venue}</th><th>{t.raptors}</th><th>{t.opponent}</th><th>{t.result}</th></tr></thead>
                <tbody>
                  {filteredGames.map((game) => (
                    <tr key={game.game}>
                      <td>{game.game}</td>
                      <td>{dateFormatter.format(new Date(`${game.date}T12:00:00`))}</td>
                      <td>{game.opponent}</td>
                      <td>{game.venue === 'home' ? t.home : t.away}</td>
                      <td>{game.raptors}</td>
                      <td>{game.opponentScore}</td>
                      <td><span className={`result-pill ${game.result === 'W' ? 'win' : 'loss'}`}>{game.result}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="dashboard-section chart-card" aria-labelledby="efficiency-heading">
          <div className="chart-header">
            <div>
              <p className="section-number">02</p>
              <h2 id="efficiency-heading">{t.efficiencyTitle}</h2>
              <p>{t.efficiencyDescription}</p>
            </div>
            <div className="context-note">
              <strong>{t.scoringContext}</strong>
              <span>{t.efficiencyContextText}</span>
            </div>
          </div>

          <div className="controls-row scatter-controls" aria-label={`${t.efficiencyTitle} filters`}>
            <SelectControl id="metric" label={t.metric} value={metric} onChange={setMetric}>
              {metricKeys.map((key) => <option value={key} key={key}>{t[key]}</option>)}
            </SelectControl>
            <SelectControl id="roster" label={t.roster} value={roster} onChange={setRoster}>
              <option value="all">{t.all}</option>
              <option value="starter">{t.starters}</option>
              <option value="bench">{t.bench}</option>
            </SelectControl>
            <label className="control slider-control" htmlFor="minimum-games">
              <span>{t.minimumGames}: <strong>{minimumGames}</strong></span>
              <input id="minimum-games" type="range" min="0" max="70" step="5" value={minimumGames} onChange={(event) => setMinimumGames(Number(event.target.value))} />
            </label>
          </div>

          <div className="chart-area" role="img" aria-label={`${t.efficiencyTitle}. ${filteredPlayers.length} ${t.player}.`}>
            {filteredPlayers.length ? (
              <ResponsiveContainer width="100%" height={430}>
                <ScatterChart margin={{ top: 20, right: 24, bottom: 24, left: 4 }}>
                  <CartesianGrid strokeDasharray="4 8" />
                  <XAxis type="number" dataKey="games" name={t.games} domain={[0, 82]} tickMargin={10} label={{ value: t.games, position: 'insideBottom', offset: -12 }} />
                  <YAxis type="number" dataKey="metricValue" name={metricLabel} domain={['dataMin - 2', 'dataMax + 2']} tickMargin={8} label={{ value: metricLabel, angle: -90, position: 'insideLeft' }} />
                  <ZAxis type="number" dataKey="minutes" range={[90, 270]} name={t.minutes} />
                  <ReferenceLine x={minimumGames} stroke="var(--muted-line)" strokeDasharray="5 5" />
                  <Tooltip cursor={{ strokeDasharray: '5 5' }} content={<PlayerTooltip metric={metric} t={t} numberFormatter={numberFormatter} />} />
                  <Scatter name={metricLabel} data={filteredPlayers} fill="var(--raptors-red)" />
                </ScatterChart>
              </ResponsiveContainer>
            ) : <p className="empty-state">{t.noPlayers}</p>}
          </div>

          <button className="table-toggle" type="button" onClick={() => setShowPlayerTable((value) => !value)} aria-expanded={showPlayerTable}>
            {showPlayerTable ? t.hideTable : t.showTable}
          </button>
          {showPlayerTable && (
            <div className="table-wrap">
              <table>
                <caption>{t.filteredTable}</caption>
                <thead><tr><th>{t.player}</th><th>{t.position}</th><th>{t.games}</th><th>{t.role}</th><th>{metricLabel}</th><th>{t.minutes}</th></tr></thead>
                <tbody>
                  {filteredPlayers.map((player) => (
                    <tr key={player.name}>
                      <td>{player.name}</td>
                      <td>{player.position}</td>
                      <td>{player.games}</td>
                      <td>{player.role === 'starter' ? t.starter : t.benchPlayer}</td>
                      <td>{numberFormatter.format(player.metricValue)}</td>
                      <td>{numberFormatter.format(player.minutes)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="dashboard-section info-grid">
          <article className="info-card">
            <p className="section-number">03</p>
            <h2>{t.methodology}</h2>
            <p>{t.methodologyText}</p>
            <p>{t.sourceText}</p>
            <div className="source-links">
              <a href="https://www.basketball-reference.com/teams/TOR/2025_games.html" target="_blank" rel="noreferrer">{t.gameSource}<span aria-hidden="true">↗</span></a>
              <a href="https://www.basketball-reference.com/teams/TOR/2025.html" target="_blank" rel="noreferrer">{t.playerSource}<span aria-hidden="true">↗</span></a>
            </div>
          </article>
          <article className="info-card accent-card">
            <p className="section-number">04</p>
            <h2>{t.accessibility}</h2>
            <p>{t.accessibilityText}</p>
            <div className="accessibility-tags" aria-label={t.accessibility}>
              <span>WCAG contrast</span><span>Keyboard</span><span>Responsive</span><span>EN / FR</span>
            </div>
          </article>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <div className="footer-brand"><BasketballMark /><strong>Raptors Data Lab</strong></div>
          <p>{t.disclaimer}</p>
          <p>SEG3125 · Assignment 5</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
