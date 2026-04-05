// ============================================================
// FIFA World Cup 2026 - Main Application
// ============================================================

(function () {
  'use strict';

  // ---- State ----
  const state = {
    currentPage: 'wallchart',
    predictions: JSON.parse(localStorage.getItem('wc2026_predictions') || '{}'),
    leagues: JSON.parse(localStorage.getItem('wc2026_leagues') || '[]'),
    username: localStorage.getItem('wc2026_username') || '',
    standings: {}
  };

  // ---- Save helpers ----
  function savePredictions() { localStorage.setItem('wc2026_predictions', JSON.stringify(state.predictions)); }
  function saveLeagues() { localStorage.setItem('wc2026_leagues', JSON.stringify(state.leagues)); }
  function saveUsername() { localStorage.setItem('wc2026_username', state.username); }

  // ---- Toast ----
  function showToast(msg, type = 'info') {
    const c = document.getElementById('toast-container');
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'times-circle' : 'info-circle'}"></i> ${msg}`;
    c.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 300); }, 3000);
  }

  // ============================================================
  // NAVIGATION
  // ============================================================
  function initNav() {
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        navigateTo(page);
      });
    });

    // Sidebar toggle
    document.getElementById('sidebar-toggle').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('collapsed');
    });

    // Mobile menu
    document.getElementById('mobile-menu-btn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('mobile-open');
    });

    // Close sidebar on page click (mobile)
    document.getElementById('main-content').addEventListener('click', () => {
      document.getElementById('sidebar').classList.remove('mobile-open');
    });

    // User badge click -> set username
    document.getElementById('user-badge').addEventListener('click', () => {
      document.getElementById('username-modal').classList.add('open');
      document.getElementById('username-input').value = state.username;
    });

    // Global search
    document.getElementById('global-search').addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (q.length >= 2) {
        // Search teams
        for (const [gKey, g] of Object.entries(WC_DATA.groups)) {
          const found = g.teams.find(t => t.name.toLowerCase().includes(q) || t.code.toLowerCase().includes(q));
          if (found) {
            navigateTo('teams');
            setTimeout(() => openTeamModal(found.code), 200);
            e.target.value = '';
            return;
          }
        }
      }
    });
  }

  function navigateTo(page) {
    state.currentPage = page;
    // Update nav links
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    const active = document.querySelector(`.nav-links a[data-page="${page}"]`);
    if (active) active.classList.add('active');
    // Update pages
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    const pageEl = document.getElementById(`page-${page}`);
    if (pageEl) pageEl.classList.add('active');
    // Update title
    const titles = {
      wallchart: 'Wall Chart', schedule: 'Schedule & Venues', teams: 'Teams & Fixtures',
      stats: 'World Cup Stats', highlights: 'Highlights', history: 'History',
      predictions: 'Match Predictor', leagues: 'Prediction Leagues'
    };
    document.getElementById('page-title').textContent = titles[page] || page;
    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('mobile-open');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ============================================================
  // COUNTDOWN
  // ============================================================
  function initCountdown() {
    function update() {
      const target = new Date('2026-06-11T20:00:00-04:00');
      const now = new Date();
      const diff = target - now;
      if (diff <= 0) {
        document.getElementById('countdown-timer').innerHTML = '<span style="color:var(--success)">Tournament Live!</span>';
        return;
      }
      const days = Math.floor(diff / 86400000);
      const hrs = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      document.getElementById('countdown-timer').innerHTML = `
        <div class="cd-unit">${days}<small>days</small></div>
        <div class="cd-unit">${hrs}<small>hrs</small></div>
        <div class="cd-unit">${mins}<small>min</small></div>
        <div class="cd-unit">${secs}<small>sec</small></div>
      `;
    }
    update();
    setInterval(update, 1000);
  }

  // ============================================================
  // WALL CHART - GROUP STAGE
  // ============================================================
  function renderGroups() {
    const grid = document.getElementById('groups-grid');
    grid.innerHTML = '';
    for (const [key, group] of Object.entries(WC_DATA.groups)) {
      // Calculate standings
      const standings = calcGroupStandings(key);
      const matches = WC_DATA.schedule.filter(m => m.group === key);

      const card = document.createElement('div');
      card.className = 'group-card';
      card.innerHTML = `
        <div class="group-card-header">
          <h3>Group ${key}</h3>
          <span class="group-badge">${group.teams.length} Teams</span>
        </div>
        <table class="group-table">
          <thead>
            <tr><th>Team</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr>
          </thead>
          <tbody>
            ${standings.map((t, i) => `
              <tr class="${i < 2 ? 'qualified' : ''}">
                <td><div class="team-cell"><span class="team-flag">${t.flag}</span><span class="team-name">${t.name}</span></div></td>
                <td>${t.played}</td><td>${t.won}</td><td>${t.drawn}</td><td>${t.lost}</td>
                <td>${t.gd > 0 ? '+' : ''}${t.gd}</td>
                <td><strong>${t.points}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
        <div class="group-matches">
          <div class="group-matches-title">Fixtures</div>
          ${matches.map(m => {
            const t1 = getTeamByCode(m.team1);
            const t2 = getTeamByCode(m.team2);
            const score = m.score1 !== null ? `${m.score1} - ${m.score2}` : 'vs';
            return `
              <div class="group-match">
                <div class="group-match-teams">
                  <span>${t1 ? t1.flag : ''} ${t1 ? t1.code : m.team1}</span>
                  <span class="group-match-vs">${score}</span>
                  <span>${t2 ? t2.code : m.team2} ${t2 ? t2.flag : ''}</span>
                </div>
                <span class="group-match-date">${formatMatchDate(m.date)}</span>
              </div>`;
          }).join('')}
        </div>
      `;
      grid.appendChild(card);
    }
  }

  function calcGroupStandings(groupKey) {
    const group = WC_DATA.groups[groupKey];
    const matches = WC_DATA.schedule.filter(m => m.group === groupKey && m.score1 !== null);
    return group.teams.map(team => {
      let played = 0, won = 0, drawn = 0, lost = 0, gf = 0, ga = 0;
      matches.forEach(m => {
        if (m.team1 === team.code) {
          played++; gf += m.score1; ga += m.score2;
          if (m.score1 > m.score2) won++;
          else if (m.score1 === m.score2) drawn++;
          else lost++;
        } else if (m.team2 === team.code) {
          played++; gf += m.score2; ga += m.score1;
          if (m.score2 > m.score1) won++;
          else if (m.score1 === m.score2) drawn++;
          else lost++;
        }
      });
      return { ...team, played, won, drawn, lost, gf, ga, gd: gf - ga, points: won * 3 + drawn };
    }).sort((a, b) => b.points - a.points || b.gd - a.gd || b.gf - a.gf);
  }

  function formatMatchDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  // ============================================================
  // WALL CHART - KNOCKOUT BRACKET
  // ============================================================
  function renderBracket() {
    const container = document.getElementById('bracket-container');
    const knockoutMatches = WC_DATA.schedule.filter(m => !m.group);

    const rounds = {
      'Round of 32': knockoutMatches.filter(m => m.stage === 'Round of 32'),
      'Round of 16': knockoutMatches.filter(m => m.stage === 'Round of 16'),
      'Quarter-Final': knockoutMatches.filter(m => m.stage === 'Quarter-Final'),
      'Semi-Final': knockoutMatches.filter(m => m.stage === 'Semi-Final'),
      'Final': knockoutMatches.filter(m => m.stage === 'Final' || m.stage === '3rd Place Play-off')
    };

    let html = '<div class="bracket">';
    for (const [roundName, matches] of Object.entries(rounds)) {
      html += `<div class="bracket-round">
        <div class="bracket-round-title">${roundName}</div>
        ${matches.map(m => {
          const venue = getVenueById(m.venue);
          return `
            <div class="bracket-match">
              <div class="bracket-match-header">
                <span>Match ${m.id}</span>
                <span>${formatMatchDate(m.date)} ${m.time}</span>
              </div>
              <div class="bracket-team ${m.score1 !== null && m.score1 > m.score2 ? 'winner' : ''}">
                <div class="bracket-team-info">
                  <span>${getFlag(m.team1)} ${getTeamDisplay(m.team1)}</span>
                </div>
                <span class="bracket-team-score">${m.score1 !== null ? m.score1 : '-'}</span>
              </div>
              <div class="bracket-team ${m.score2 !== null && m.score2 > m.score1 ? 'winner' : ''}">
                <div class="bracket-team-info">
                  <span>${getFlag(m.team2)} ${getTeamDisplay(m.team2)}</span>
                </div>
                <span class="bracket-team-score">${m.score2 !== null ? m.score2 : '-'}</span>
              </div>
            </div>`;
        }).join('')}
      </div>`;
    }
    html += '</div>';
    container.innerHTML = html;
  }

  function getTeamDisplay(code) {
    const team = getTeamByCode(code);
    return team ? team.name : code;
  }

  // Wall Chart tabs
  function initWCTabs() {
    document.querySelectorAll('.wc-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.wc-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`tab-${tab.dataset.tab}`).classList.add('active');
      });
    });
  }

  // ============================================================
  // SCHEDULE
  // ============================================================
  function renderSchedule() {
    renderVenues();
    renderMatchList();
    populateFilters();
    initScheduleFilters();
  }

  function renderVenues() {
    const container = document.getElementById('venues-showcase');
    container.innerHTML = WC_DATA.venues.map(v => `
      <div class="venue-card" data-venue="${v.id}">
        <span class="venue-country-flag">${v.country === 'USA' ? '\ud83c\uddfa\ud83c\uddf8' : v.country === 'Mexico' ? '\ud83c\uddf2\ud83c\uddfd' : '\ud83c\udde8\ud83c\udde6'}</span>
        <div class="venue-icon"><i class="fas fa-stadium"></i></div>
        <div class="venue-name">${v.name}</div>
        <div class="venue-city">${v.city}</div>
        <div class="venue-capacity">${v.capacity.toLocaleString()} seats</div>
      </div>
    `).join('');

    container.querySelectorAll('.venue-card').forEach(card => {
      card.addEventListener('click', () => {
        document.getElementById('filter-venue').value = card.dataset.venue;
        renderMatchList();
        card.classList.toggle('active');
      });
    });
  }

  function renderMatchList(filters = {}) {
    const container = document.getElementById('schedule-list');
    let matches = [...WC_DATA.schedule];

    // Apply filters
    const stage = document.getElementById('filter-stage')?.value || 'all';
    const group = document.getElementById('filter-group')?.value || 'all';
    const venue = document.getElementById('filter-venue')?.value || 'all';
    const date = document.getElementById('filter-date')?.value || '';

    if (stage !== 'all') {
      if (stage === 'group') matches = matches.filter(m => m.group);
      else matches = matches.filter(m => m.stage === stage);
    }
    if (group !== 'all') matches = matches.filter(m => m.group === group);
    if (venue !== 'all') matches = matches.filter(m => m.venue === venue);
    if (date) matches = matches.filter(m => m.date === date);

    // Group by date
    const byDate = {};
    matches.forEach(m => {
      if (!byDate[m.date]) byDate[m.date] = [];
      byDate[m.date].push(m);
    });

    let html = '';
    const sortedDates = Object.keys(byDate).sort();
    for (const date of sortedDates) {
      html += `<div class="schedule-date-header">${formatDate(date)}</div>`;
      byDate[date].sort((a, b) => a.time.localeCompare(b.time)).forEach(m => {
        const t1 = getTeamByCode(m.team1);
        const t2 = getTeamByCode(m.team2);
        const v = getVenueById(m.venue);
        const scoreDisplay = m.score1 !== null ? `${m.score1} - ${m.score2}` : `${m.time}`;
        const isLive = false; // Would be dynamic in real app

        html += `
          <div class="match-card">
            <div class="match-team right">
              <span>${t1 ? t1.name : m.team1}</span>
              <span class="team-flag">${t1 ? t1.flag : ''}</span>
            </div>
            <div class="match-score-box ${isLive ? 'live' : ''}">${scoreDisplay}</div>
            <div class="match-team">
              <span class="team-flag">${t2 ? t2.flag : ''}</span>
              <span>${t2 ? t2.name : m.team2}</span>
            </div>
            <div class="match-info">
              <div class="match-venue">${v ? v.name : ''}</div>
              <div class="match-venue">${v ? v.city : ''}</div>
              <span class="match-stage-badge">${m.stage}</span>
            </div>
          </div>`;
      });
    }

    if (!html) html = '<div style="text-align:center;padding:40px;color:var(--text-muted)">No matches found for selected filters</div>';
    container.innerHTML = html;
  }

  function populateFilters() {
    // Groups
    const groupSelect = document.getElementById('filter-group');
    const teamGroupSelect = document.getElementById('filter-team-group');
    Object.keys(WC_DATA.groups).forEach(g => {
      groupSelect.innerHTML += `<option value="${g}">Group ${g}</option>`;
      if (teamGroupSelect) teamGroupSelect.innerHTML += `<option value="${g}">Group ${g}</option>`;
    });

    // Venues
    const venueSelect = document.getElementById('filter-venue');
    WC_DATA.venues.forEach(v => {
      venueSelect.innerHTML += `<option value="${v.id}">${v.name}</option>`;
    });
  }

  function initScheduleFilters() {
    ['filter-stage', 'filter-group', 'filter-venue', 'filter-date'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('change', () => renderMatchList());
    });
  }

  // ============================================================
  // TEAMS
  // ============================================================
  function renderTeams() {
    const grid = document.getElementById('teams-grid');
    let allTeams = [];
    for (const [gKey, g] of Object.entries(WC_DATA.groups)) {
      g.teams.forEach(t => allTeams.push({ ...t, groupKey: gKey }));
    }

    function render(teams) {
      grid.innerHTML = teams.map(t => `
        <div class="team-card" data-code="${t.code}">
          <span class="team-card-flag">${t.flag}</span>
          <div class="team-card-name">${t.name}</div>
          <div class="team-card-meta">${t.confederation} | Rank #${t.ranking}</div>
          <span class="team-card-group">Group ${t.groupKey}</span>
        </div>
      `).join('');

      grid.querySelectorAll('.team-card').forEach(card => {
        card.addEventListener('click', () => openTeamModal(card.dataset.code));
      });
    }

    render(allTeams);

    // Filters
    document.getElementById('filter-confederation').addEventListener('change', (e) => {
      let filtered = allTeams;
      if (e.target.value !== 'all') filtered = filtered.filter(t => t.confederation === e.target.value);
      const gv = document.getElementById('filter-team-group').value;
      if (gv !== 'all') filtered = filtered.filter(t => t.groupKey === gv);
      render(filtered);
    });
    document.getElementById('filter-team-group').addEventListener('change', (e) => {
      let filtered = allTeams;
      if (e.target.value !== 'all') filtered = filtered.filter(t => t.groupKey === e.target.value);
      const cv = document.getElementById('filter-confederation').value;
      if (cv !== 'all') filtered = filtered.filter(t => t.confederation === cv);
      render(filtered);
    });
  }

  function openTeamModal(code) {
    const team = getTeamByCode(code);
    if (!team) return;
    const modal = document.getElementById('team-modal');
    const content = document.getElementById('team-modal-content');
    const fixtures = WC_DATA.schedule.filter(m => m.team1 === code || m.team2 === code);

    content.innerHTML = `
      <div class="modal-header">
        <h3>${team.flag} ${team.name}</h3>
        <button class="modal-close" onclick="document.getElementById('team-modal').classList.remove('open')">&times;</button>
      </div>
      <div class="modal-body">
        <div class="team-modal-hero">
          <span class="team-modal-flag">${team.flag}</span>
          <div class="team-modal-name">${team.name}</div>
          <div class="team-modal-info">
            <span><strong>Code:</strong> ${team.code}</span>
            <span><strong>Group:</strong> ${team.group}</span>
            <span><strong>Rank:</strong> #${team.ranking}</span>
            <span><strong>Conf:</strong> ${team.confederation}</span>
          </div>
        </div>
        <div class="team-modal-fixtures">
          <h4>Fixtures</h4>
          ${fixtures.map(m => {
            const opp = m.team1 === code ? m.team2 : m.team1;
            const oppTeam = getTeamByCode(opp);
            const venue = getVenueById(m.venue);
            const score = m.score1 !== null
              ? (m.team1 === code ? `${m.score1} - ${m.score2}` : `${m.score2} - ${m.score1}`)
              : m.time;
            return `
              <div class="team-fixture">
                <span>${m.stage}</span>
                <span>vs ${oppTeam ? oppTeam.flag : ''} ${oppTeam ? oppTeam.name : opp}</span>
                <span><strong>${score}</strong></span>
                <span>${formatMatchDate(m.date)}</span>
                <span style="color:var(--text-muted);font-size:0.75rem">${venue ? venue.city : ''}</span>
              </div>`;
          }).join('')}
        </div>
      </div>
    `;
    modal.classList.add('open');
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
  }

  // ============================================================
  // STATS
  // ============================================================
  function renderStats() {
    const dashboard = document.getElementById('stats-dashboard');
    const s = WC_DATA.stats;

    dashboard.innerHTML = `
      <!-- Most World Cup Wins -->
      <div class="stat-card">
        <div class="stat-card-header">
          <i class="fas fa-trophy"></i>
          <h3>Most World Cup Wins</h3>
        </div>
        <div class="stat-card-body">
          ${s.mostWins.map((t, i) => `
            <div class="stat-bar-row">
              <div class="stat-bar-label">
                <span><span class="stat-rank">${i + 1}.</span> ${t.country}</span>
                <span class="stat-value">${t.wins} titles</span>
              </div>
              <div class="stat-bar"><div class="stat-bar-fill" style="width:${(t.wins / 5) * 100}%"></div></div>
              <div style="font-size:0.7rem;color:var(--text-muted);margin-top:2px">${t.years}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- All-Time Top Scorers -->
      <div class="stat-card">
        <div class="stat-card-header">
          <i class="fas fa-futbol"></i>
          <h3>All-Time Top Scorers</h3>
        </div>
        <div class="stat-card-body">
          ${s.allTimeTopScorers.map((p, i) => `
            <div class="stat-row">
              <span class="stat-rank">${i + 1}</span>
              <span class="stat-name">${p.name}<span class="stat-sub">${p.country}</span></span>
              <span class="stat-value">${p.goals} goals</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Most Appearances -->
      <div class="stat-card">
        <div class="stat-card-header">
          <i class="fas fa-running"></i>
          <h3>Most Appearances</h3>
        </div>
        <div class="stat-card-body">
          ${s.mostAppearances.map((p, i) => `
            <div class="stat-row">
              <span class="stat-rank">${i + 1}</span>
              <span class="stat-name">${p.name}<span class="stat-sub">${p.country}</span></span>
              <span class="stat-value">${p.apps} apps</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Tournament 2026 Info -->
      <div class="stat-card">
        <div class="stat-card-header">
          <i class="fas fa-info-circle"></i>
          <h3>2026 Tournament Facts</h3>
        </div>
        <div class="stat-card-body">
          <div class="stat-row"><span class="stat-name">Total Teams</span><span class="stat-value">48</span></div>
          <div class="stat-row"><span class="stat-name">Total Groups</span><span class="stat-value">12</span></div>
          <div class="stat-row"><span class="stat-name">Total Matches</span><span class="stat-value">104</span></div>
          <div class="stat-row"><span class="stat-name">Host Countries</span><span class="stat-value">3</span></div>
          <div class="stat-row"><span class="stat-name">Venues</span><span class="stat-value">16</span></div>
          <div class="stat-row"><span class="stat-name">Duration</span><span class="stat-value">39 days</span></div>
        </div>
      </div>

      <!-- Record Highlights -->
      <div class="stat-highlight-card">
        <div class="stat-highlight-value">${s.recordAttendance.attendance}</div>
        <div class="stat-highlight-label">Record Attendance</div>
        <div class="stat-highlight-detail">${s.recordAttendance.match} at ${s.recordAttendance.venue}</div>
      </div>

      <div class="stat-highlight-card">
        <div class="stat-highlight-value">${s.fastestGoal.time}</div>
        <div class="stat-highlight-label">Fastest Goal Ever</div>
        <div class="stat-highlight-detail">${s.fastestGoal.player} - ${s.fastestGoal.match}</div>
      </div>
    `;
  }

  // ============================================================
  // HIGHLIGHTS
  // ============================================================
  function renderHighlights() {
    const highlights = [
      { year: 2022, title: "Messi's Crowning Glory", desc: "Lionel Messi finally lifts the World Cup after a dramatic final against France, ending 3-3 before winning on penalties.", category: "Final" },
      { year: 2022, title: "Mbappe's Hat-trick in the Final", desc: "Kylian Mbappe scores three goals in the final, including two in 97 seconds to force extra time.", category: "Goals" },
      { year: 2022, title: "Saudi Arabia Stun Argentina", desc: "Saudi Arabia pull off one of the greatest World Cup upsets, beating Argentina 2-1 in the group stage.", category: "Upset" },
      { year: 2022, title: "Morocco's Historic Run", desc: "Morocco become the first African nation to reach a World Cup semi-final, beating Belgium, Spain and Portugal.", category: "Historic" },
      { year: 2018, title: "France's Dominant Campaign", desc: "A young French side led by Mbappe and Griezmann win the World Cup with a commanding 4-2 victory over Croatia.", category: "Final" },
      { year: 2018, title: "Germany Crash Out in Groups", desc: "Defending champions Germany are eliminated in the group stage for the first time since 1938.", category: "Shock" },
      { year: 2014, title: "Germany 7-1 Brazil", desc: "Germany humiliate hosts Brazil with a historic 7-1 semi-final victory in Belo Horizonte.", category: "Historic" },
      { year: 2014, title: "Gotze's Final Winner", desc: "Mario Gotze scores a stunning extra-time volley to give Germany the World Cup against Argentina.", category: "Goals" },
      { year: 2010, title: "Spain's Tiki-Taka Triumph", desc: "Spain win their first World Cup with Iniesta's extra-time goal in the final against Netherlands.", category: "Final" },
      { year: 2006, title: "Zidane's Headbutt", desc: "Zinedine Zidane headbutts Marco Materazzi in the World Cup final, ending his career with a red card.", category: "Iconic" },
      { year: 2002, title: "Ronaldo's Redemption", desc: "Ronaldo scores twice in the final as Brazil beat Germany 2-0, redeeming himself after the 1998 final heartbreak.", category: "Goals" },
      { year: 1998, title: "Zidane's Double Header", desc: "Zinedine Zidane scores two headers as France beat Brazil 3-0 to win the World Cup on home soil.", category: "Final" },
      { year: 1986, title: "Maradona's Hand of God & Goal of the Century", desc: "Diego Maradona scores the controversial 'Hand of God' and the greatest individual goal ever in the same match against England.", category: "Iconic" },
      { year: 1970, title: "Brazil's Beautiful Game", desc: "Pele leads the greatest team ever assembled to a 4-1 victory over Italy, with Carlos Alberto's iconic final goal.", category: "Historic" },
      { year: 1966, title: "England Win on Home Soil", desc: "Geoff Hurst scores a hat-trick as England beat West Germany 4-2 in the famous Wembley final.", category: "Final" },
      { year: 1950, title: "The Maracanazo", desc: "Uruguay shock hosts Brazil in the final match of the 1950 World Cup, winning 2-1 in front of 200,000 fans.", category: "Upset" }
    ];

    const grid = document.getElementById('highlights-grid');
    grid.innerHTML = highlights.map(h => `
      <div class="highlight-card">
        <div class="highlight-thumbnail">
          <span class="highlight-year">${h.year}</span>
          <i class="fas fa-play-circle play-icon"></i>
        </div>
        <div class="highlight-body">
          <div class="highlight-title">${h.title}</div>
          <div class="highlight-desc">${h.desc}</div>
          <div class="highlight-meta">
            <span><i class="fas fa-tag"></i> ${h.category}</span>
            <span><i class="fas fa-calendar"></i> ${h.year} World Cup</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ============================================================
  // HISTORY
  // ============================================================
  function renderHistory() {
    const timeline = document.getElementById('history-timeline');
    timeline.innerHTML = WC_DATA.history.slice().reverse().map(h => `
      <div class="history-item">
        <div class="history-card">
          <div class="history-year">${h.year}</div>
          <div class="history-host"><i class="fas fa-map-marker-alt"></i> ${h.host} | ${h.teams} teams</div>
          <div class="history-details">
            <div class="history-detail">
              <span class="history-detail-label">Winner</span>
              <span class="history-detail-value">${h.winner}</span>
            </div>
            <div class="history-detail">
              <span class="history-detail-label">Runner-Up</span>
              <span class="history-detail-value">${h.runnerUp}</span>
            </div>
            <div class="history-detail">
              <span class="history-detail-label">Top Scorer</span>
              <span class="history-detail-value">${h.topScorer}</span>
            </div>
            <div class="history-detail">
              <span class="history-detail-label">Teams</span>
              <span class="history-detail-value">${h.teams}</span>
            </div>
            <div class="history-final">
              <span class="history-detail-label">Final</span>
              <span class="history-detail-value">${h.final}</span>
            </div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // ============================================================
  // PREDICTIONS
  // ============================================================
  function renderPredictions() {
    const list = document.getElementById('predictions-list');
    const filterStage = document.getElementById('pred-filter-stage');

    function render() {
      const filter = filterStage.value;
      let matches = [...WC_DATA.schedule];
      if (filter === 'group') matches = matches.filter(m => m.group);
      else if (filter === 'knockout') matches = matches.filter(m => !m.group);

      list.innerHTML = matches.map(m => {
        const t1 = getTeamByCode(m.team1);
        const t2 = getTeamByCode(m.team2);
        const pred = state.predictions[m.id] || {};
        const hasPred = pred.score1 !== undefined;

        return `
          <div class="prediction-card ${hasPred ? 'predicted' : ''}" data-match-id="${m.id}">
            <div class="match-team right">
              <span>${t1 ? t1.name : m.team1}</span>
              <span class="team-flag">${t1 ? t1.flag : ''}</span>
            </div>
            <div style="text-align:center">
              <div class="prediction-inputs">
                <input type="number" class="prediction-input" data-side="1" min="0" max="20" value="${hasPred ? pred.score1 : ''}" placeholder="-">
                <span class="prediction-vs">VS</span>
                <input type="number" class="prediction-input" data-side="2" min="0" max="20" value="${hasPred ? pred.score2 : ''}" placeholder="-">
              </div>
              <div class="prediction-meta">${m.stage} | ${formatMatchDate(m.date)}</div>
              <button class="prediction-save-btn">Save Prediction</button>
            </div>
            <div class="match-team">
              <span class="team-flag">${t2 ? t2.flag : ''}</span>
              <span>${t2 ? t2.name : m.team2}</span>
            </div>
          </div>
        `;
      }).join('');

      // Attach save handlers
      list.querySelectorAll('.prediction-save-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const card = e.target.closest('.prediction-card');
          const matchId = card.dataset.matchId;
          const inputs = card.querySelectorAll('.prediction-input');
          const s1 = parseInt(inputs[0].value);
          const s2 = parseInt(inputs[1].value);
          if (isNaN(s1) || isNaN(s2) || s1 < 0 || s2 < 0) {
            showToast('Please enter valid scores for both teams', 'error');
            return;
          }
          state.predictions[matchId] = { score1: s1, score2: s2 };
          savePredictions();
          card.classList.add('predicted');
          showToast('Prediction saved!', 'success');
          updatePredictionStats();
        });
      });
    }

    render();
    filterStage.addEventListener('change', render);
    updatePredictionStats();
  }

  function updatePredictionStats() {
    const total = Object.keys(state.predictions).length;
    let correct = 0, exact = 0, points = 0;

    for (const [matchId, pred] of Object.entries(state.predictions)) {
      const match = WC_DATA.schedule.find(m => m.id === parseInt(matchId));
      if (match && match.score1 !== null) {
        // Check exact score
        if (pred.score1 === match.score1 && pred.score2 === match.score2) {
          exact++;
          points += 3;
        }
        // Check correct result (win/draw/loss)
        const predResult = pred.score1 > pred.score2 ? 'w' : pred.score1 < pred.score2 ? 'l' : 'd';
        const actualResult = match.score1 > match.score2 ? 'w' : match.score1 < match.score2 ? 'l' : 'd';
        if (predResult === actualResult) {
          correct++;
          if (pred.score1 !== match.score1 || pred.score2 !== match.score2) points += 1;
        }
      }
    }

    document.getElementById('pred-total').textContent = total;
    document.getElementById('pred-correct').textContent = correct;
    document.getElementById('pred-exact').textContent = exact;
    document.getElementById('pred-points').textContent = points;
  }

  // ============================================================
  // PREDICTION LEAGUES
  // ============================================================
  function renderLeagues() {
    const container = document.getElementById('leagues-container');

    if (state.leagues.length === 0) {
      container.innerHTML = `
        <div class="league-empty" style="grid-column:1/-1">
          <i class="fas fa-users"></i>
          <h3>No Leagues Yet</h3>
          <p>Create a league and invite your friends to compete!</p>
        </div>
      `;
    } else {
      container.innerHTML = state.leagues.map((league, idx) => `
        <div class="league-card" data-league-idx="${idx}">
          <div class="league-card-header">
            <span class="league-name">${league.name}</span>
            <span class="league-code" title="Click to copy code">${league.code}</span>
          </div>
          <div class="league-body">
            ${league.members.sort((a, b) => b.points - a.points).map((m, i) => `
              <div class="league-member">
                <span class="league-member-rank">${i === 0 ? '\ud83e\udd47' : i === 1 ? '\ud83e\udd48' : i === 2 ? '\ud83e\udd49' : (i + 1)}</span>
                <span class="league-member-name">${m.name}${m.name === state.username ? ' (You)' : ''}</span>
                <span class="league-member-points">${m.points} pts</span>
              </div>
            `).join('')}
            <div style="margin-top:12px;display:flex;gap:8px">
              <button class="btn btn-sm btn-secondary add-member-btn" data-idx="${idx}"><i class="fas fa-user-plus"></i> Add Player</button>
              <button class="btn btn-sm btn-danger delete-league-btn" data-idx="${idx}"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        </div>
      `).join('');

      // Copy league code
      container.querySelectorAll('.league-code').forEach(el => {
        el.addEventListener('click', () => {
          navigator.clipboard.writeText(el.textContent).then(() => showToast('League code copied!', 'success'));
        });
      });

      // Delete league
      container.querySelectorAll('.delete-league-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.idx);
          if (confirm('Delete this league?')) {
            state.leagues.splice(idx, 1);
            saveLeagues();
            renderLeagues();
            showToast('League deleted', 'info');
          }
        });
      });

      // Add member
      container.querySelectorAll('.add-member-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.idx);
          const name = prompt('Enter player name:');
          if (name && name.trim()) {
            state.leagues[idx].members.push({ name: name.trim(), points: 0 });
            saveLeagues();
            renderLeagues();
            showToast(`${name.trim()} added to the league!`, 'success');
          }
        });
      });
    }

    // Create league
    document.getElementById('btn-create-league').onclick = () => {
      if (!state.username) {
        document.getElementById('username-modal').classList.add('open');
        return;
      }
      const modal = document.getElementById('league-modal');
      const body = document.getElementById('league-modal-body');
      document.getElementById('league-modal-title').textContent = 'Create League';
      body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:12px">
          <label style="font-size:0.8rem;color:var(--text-secondary)">League Name</label>
          <input type="text" id="new-league-name" class="input-field" placeholder="e.g., Office Legends" maxlength="30">
          <button class="btn btn-primary" id="confirm-create-league" style="width:100%">Create League</button>
        </div>
      `;
      modal.classList.add('open');

      document.getElementById('confirm-create-league').onclick = () => {
        const name = document.getElementById('new-league-name').value.trim();
        if (!name) { showToast('Please enter a league name', 'error'); return; }
        const code = generateLeagueCode();
        state.leagues.push({
          name,
          code,
          members: [{ name: state.username, points: Object.keys(state.predictions).length }],
          created: new Date().toISOString()
        });
        saveLeagues();
        modal.classList.remove('open');
        renderLeagues();
        showToast(`League "${name}" created! Code: ${code}`, 'success');
      };
    };

    // Join league
    document.getElementById('btn-join-league').onclick = () => {
      if (!state.username) {
        document.getElementById('username-modal').classList.add('open');
        return;
      }
      const modal = document.getElementById('league-modal');
      const body = document.getElementById('league-modal-body');
      document.getElementById('league-modal-title').textContent = 'Join League';
      body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:12px">
          <label style="font-size:0.8rem;color:var(--text-secondary)">League Code</label>
          <input type="text" id="join-league-code" class="input-field" placeholder="Enter league code" maxlength="8" style="text-transform:uppercase">
          <button class="btn btn-primary" id="confirm-join-league" style="width:100%">Join League</button>
        </div>
      `;
      modal.classList.add('open');

      document.getElementById('confirm-join-league').onclick = () => {
        const code = document.getElementById('join-league-code').value.trim().toUpperCase();
        const league = state.leagues.find(l => l.code === code);
        if (!league) { showToast('League not found', 'error'); return; }
        if (league.members.find(m => m.name === state.username)) {
          showToast('You are already in this league', 'error');
          return;
        }
        league.members.push({ name: state.username, points: Object.keys(state.predictions).length });
        saveLeagues();
        modal.classList.remove('open');
        renderLeagues();
        showToast(`Joined "${league.name}"!`, 'success');
      };
    };

    // Close league modal
    document.getElementById('close-league-modal').onclick = () => {
      document.getElementById('league-modal').classList.remove('open');
    };
    document.getElementById('league-modal').addEventListener('click', (e) => {
      if (e.target.id === 'league-modal') e.target.classList.remove('open');
    });
  }

  function generateLeagueCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  }

  // ============================================================
  // USERNAME
  // ============================================================
  function initUsername() {
    if (state.username) {
      document.getElementById('user-name').textContent = state.username;
    }

    document.getElementById('btn-save-username').addEventListener('click', () => {
      const name = document.getElementById('username-input').value.trim();
      if (!name) { showToast('Please enter a name', 'error'); return; }
      state.username = name;
      saveUsername();
      document.getElementById('user-name').textContent = name;
      document.getElementById('username-modal').classList.remove('open');
      showToast(`Welcome, ${name}!`, 'success');
    });

    document.getElementById('username-modal').addEventListener('click', (e) => {
      if (e.target.id === 'username-modal') e.target.classList.remove('open');
    });
  }

  // ============================================================
  // INIT
  // ============================================================
  function init() {
    initNav();
    initCountdown();
    initWCTabs();
    initUsername();

    // Render all pages
    renderGroups();
    renderBracket();
    renderSchedule();
    renderTeams();
    renderStats();
    renderHighlights();
    renderHistory();
    renderPredictions();
    renderLeagues();
  }

  // Start the app
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
