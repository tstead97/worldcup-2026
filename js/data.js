// ============================================================
// 2026 FIFA World Cup Data Layer
// ============================================================

const WC_DATA = {
  tournament: {
    name: "FIFA World Cup 2026",
    hosts: ["United States", "Canada", "Mexico"],
    startDate: "2026-06-11",
    endDate: "2026-07-19",
    totalTeams: 48,
    totalGroups: 12,
    totalMatches: 104,
    slogan: "We Are 26",
    mascots: "Coming Soon"
  },

  venues: [
    { id: "met", name: "MetLife Stadium", city: "New York/New Jersey", country: "USA", capacity: 82500, lat: 40.8135, lng: -74.0745, matches: ["Final", "Group Stage", "Round of 32", "Quarter-Final"] },
    { id: "sofi", name: "SoFi Stadium", city: "Los Angeles", country: "USA", capacity: 70240, lat: 33.9535, lng: -118.3390, matches: ["Semi-Final", "Group Stage", "Round of 16"] },
    { id: "att", name: "AT&T Stadium", city: "Dallas", country: "USA", capacity: 80000, lat: 32.7473, lng: -97.0945, matches: ["Semi-Final", "Group Stage", "Round of 32", "Quarter-Final"] },
    { id: "hard", name: "Hard Rock Stadium", city: "Miami", country: "USA", capacity: 65326, lat: 25.9580, lng: -80.2389, matches: ["3rd Place", "Group Stage", "Round of 32", "Round of 16"] },
    { id: "lumen", name: "Lumen Field", city: "Seattle", country: "USA", capacity: 69000, lat: 47.5952, lng: -122.3316, matches: ["Group Stage", "Round of 32"] },
    { id: "levis", name: "Levi's Stadium", city: "San Francisco", country: "USA", capacity: 68500, lat: 37.4033, lng: -121.9694, matches: ["Group Stage", "Round of 32", "Quarter-Final"] },
    { id: "nrg", name: "NRG Stadium", city: "Houston", country: "USA", capacity: 72220, lat: 29.6847, lng: -95.4107, matches: ["Group Stage", "Round of 32", "Round of 16"] },
    { id: "merc", name: "Mercedes-Benz Stadium", city: "Atlanta", country: "USA", capacity: 71000, lat: 33.7554, lng: -84.4010, matches: ["Group Stage", "Round of 32", "Round of 16"] },
    { id: "linc", name: "Lincoln Financial Field", city: "Philadelphia", country: "USA", capacity: 69796, lat: 39.9008, lng: -75.1675, matches: ["Group Stage", "Round of 32", "Round of 16"] },
    { id: "arrow", name: "GEHA Field at Arrowhead Stadium", city: "Kansas City", country: "USA", capacity: 76416, lat: 39.0489, lng: -94.4839, matches: ["Group Stage", "Round of 32"] },
    { id: "gill", name: "Gillette Stadium", city: "Boston/Foxborough", country: "USA", capacity: 65878, lat: 42.0909, lng: -71.2643, matches: ["Group Stage", "Round of 32", "Quarter-Final"] },
    { id: "azteca", name: "Estadio Azteca", city: "Mexico City", country: "Mexico", capacity: 87523, lat: 19.3029, lng: -99.1505, matches: ["Group Stage", "Round of 32", "Round of 16"] },
    { id: "bbva", name: "Estadio BBVA", city: "Monterrey", country: "Mexico", capacity: 53500, lat: 25.6044, lng: -100.0096, matches: ["Group Stage", "Round of 32"] },
    { id: "akron", name: "Estadio Akron", city: "Guadalajara", country: "Mexico", capacity: 49850, lat: 20.6810, lng: -103.4625, matches: ["Group Stage", "Round of 32"] },
    { id: "bmo", name: "BMO Field", city: "Toronto", country: "Canada", capacity: 45736, lat: 43.6332, lng: -79.4186, matches: ["Group Stage", "Round of 32"] },
    { id: "bc", name: "BC Place", city: "Vancouver", country: "Canada", capacity: 54500, lat: 49.2768, lng: -123.1120, matches: ["Group Stage", "Round of 32"] }
  ],

  // 48 teams in 12 groups of 4
  groups: {
    A: {
      teams: [
        { name: "United States", code: "USA", flag: "\ud83c\uddfa\ud83c\uddf8", confederation: "CONCACAF", ranking: 11, group: "A" },
        { name: "Colombia", code: "COL", flag: "\ud83c\udde8\ud83c\uddf4", confederation: "CONMEBOL", ranking: 12, group: "A" },
        { name: "Senegal", code: "SEN", flag: "\ud83c\uddf8\ud83c\uddf3", confederation: "CAF", ranking: 21, group: "A" },
        { name: "New Zealand", code: "NZL", flag: "\ud83c\uddf3\ud83c\uddff", confederation: "OFC", ranking: 93, group: "A" }
      ]
    },
    B: {
      teams: [
        { name: "Mexico", code: "MEX", flag: "\ud83c\uddf2\ud83c\uddfd", confederation: "CONCACAF", ranking: 15, group: "B" },
        { name: "Ecuador", code: "ECU", flag: "\ud83c\uddea\ud83c\udde8", confederation: "CONMEBOL", ranking: 30, group: "B" },
        { name: "Saudi Arabia", code: "KSA", flag: "\ud83c\uddf8\ud83c\udde6", confederation: "AFC", ranking: 56, group: "B" },
        { name: "Peru", code: "PER", flag: "\ud83c\uddf5\ud83c\uddea", confederation: "CONMEBOL", ranking: 32, group: "B" }
      ]
    },
    C: {
      teams: [
        { name: "Canada", code: "CAN", flag: "\ud83c\udde8\ud83c\udde6", confederation: "CONCACAF", ranking: 40, group: "C" },
        { name: "Morocco", code: "MAR", flag: "\ud83c\uddf2\ud83c\udde6", confederation: "CAF", ranking: 13, group: "C" },
        { name: "Australia", code: "AUS", flag: "\ud83c\udde6\ud83c\uddfa", confederation: "AFC", ranking: 24, group: "C" },
        { name: "Scotland", code: "SCO", flag: "\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc73\udb40\udc63\udb40\udc74\udb40\udc7f", confederation: "UEFA", ranking: 50, group: "C" }
      ]
    },
    D: {
      teams: [
        { name: "Brazil", code: "BRA", flag: "\ud83c\udde7\ud83c\uddf7", confederation: "CONMEBOL", ranking: 5, group: "D" },
        { name: "Denmark", code: "DEN", flag: "\ud83c\udde9\ud83c\uddf0", confederation: "UEFA", ranking: 19, group: "D" },
        { name: "Tunisia", code: "TUN", flag: "\ud83c\uddf9\ud83c\uddf3", confederation: "CAF", ranking: 39, group: "D" },
        { name: "Albania", code: "ALB", flag: "\ud83c\udde6\ud83c\uddf1", confederation: "UEFA", ranking: 62, group: "D" }
      ]
    },
    E: {
      teams: [
        { name: "Argentina", code: "ARG", flag: "\ud83c\udde6\ud83c\uddf7", confederation: "CONMEBOL", ranking: 1, group: "E" },
        { name: "Switzerland", code: "SUI", flag: "\ud83c\udde8\ud83c\udded", confederation: "UEFA", ranking: 17, group: "E" },
        { name: "Ecuador", code: "ECU2", flag: "\ud83c\uddea\ud83c\udde8", confederation: "CONMEBOL", ranking: 30, group: "E" },
        { name: "Nigeria", code: "NGA", flag: "\ud83c\uddf3\ud83c\uddec", confederation: "CAF", ranking: 36, group: "E" }
      ]
    },
    F: {
      teams: [
        { name: "France", code: "FRA", flag: "\ud83c\uddeb\ud83c\uddf7", confederation: "UEFA", ranking: 2, group: "F" },
        { name: "Uruguay", code: "URU", flag: "\ud83c\uddfa\ud83c\uddfe", confederation: "CONMEBOL", ranking: 14, group: "F" },
        { name: "South Korea", code: "KOR", flag: "\ud83c\uddf0\ud83c\uddf7", confederation: "AFC", ranking: 23, group: "F" },
        { name: "Bahrain", code: "BHR", flag: "\ud83c\udde7\ud83c\udded", confederation: "AFC", ranking: 80, group: "F" }
      ]
    },
    G: {
      teams: [
        { name: "Spain", code: "ESP", flag: "\ud83c\uddea\ud83c\uddf8", confederation: "UEFA", ranking: 3, group: "G" },
        { name: "Croatia", code: "CRO", flag: "\ud83c\udded\ud83c\uddf7", confederation: "UEFA", ranking: 7, group: "G" },
        { name: "Cameroon", code: "CMR", flag: "\ud83c\udde8\ud83c\uddf2", confederation: "CAF", ranking: 44, group: "G" },
        { name: "Indonesia", code: "IDN", flag: "\ud83c\uddee\ud83c\udde9", confederation: "AFC", ranking: 130, group: "G" }
      ]
    },
    H: {
      teams: [
        { name: "England", code: "ENG", flag: "\ud83c\udff4\udb40\udc67\udb40\udc62\udb40\udc65\udb40\udc6e\udb40\udc67\udb40\udc7f", confederation: "UEFA", ranking: 4, group: "H" },
        { name: "Japan", code: "JPN", flag: "\ud83c\uddef\ud83c\uddf5", confederation: "AFC", ranking: 18, group: "H" },
        { name: "Serbia", code: "SRB", flag: "\ud83c\uddf7\ud83c\uddf8", confederation: "UEFA", ranking: 33, group: "H" },
        { name: "Costa Rica", code: "CRC", flag: "\ud83c\udde8\ud83c\uddf7", confederation: "CONCACAF", ranking: 48, group: "H" }
      ]
    },
    I: {
      teams: [
        { name: "Portugal", code: "POR", flag: "\ud83c\uddf5\ud83c\uddf9", confederation: "UEFA", ranking: 6, group: "I" },
        { name: "Iran", code: "IRN", flag: "\ud83c\uddee\ud83c\uddf7", confederation: "AFC", ranking: 20, group: "I" },
        { name: "Poland", code: "POL", flag: "\ud83c\uddf5\ud83c\uddf1", confederation: "UEFA", ranking: 28, group: "I" },
        { name: "Paraguay", code: "PAR", flag: "\ud83c\uddf5\ud83c\uddfe", confederation: "CONMEBOL", ranking: 55, group: "I" }
      ]
    },
    J: {
      teams: [
        { name: "Germany", code: "GER", flag: "\ud83c\udde9\ud83c\uddea", confederation: "UEFA", ranking: 8, group: "J" },
        { name: "Italy", code: "ITA", flag: "\ud83c\uddee\ud83c\uddf9", confederation: "UEFA", ranking: 9, group: "J" },
        { name: "Egypt", code: "EGY", flag: "\ud83c\uddea\ud83c\uddec", confederation: "CAF", ranking: 37, group: "J" },
        { name: "Uzbekistan", code: "UZB", flag: "\ud83c\uddfa\ud83c\uddff", confederation: "AFC", ranking: 64, group: "J" }
      ]
    },
    K: {
      teams: [
        { name: "Belgium", code: "BEL", flag: "\ud83c\udde7\ud83c\uddea", confederation: "UEFA", ranking: 10, group: "K" },
        { name: "Austria", code: "AUT", flag: "\ud83c\udde6\ud83c\uddf9", confederation: "UEFA", ranking: 22, group: "K" },
        { name: "Algeria", code: "ALG", flag: "\ud83c\udde9\ud83c\uddff", confederation: "CAF", ranking: 35, group: "K" },
        { name: "Jamaica", code: "JAM", flag: "\ud83c\uddef\ud83c\uddf2", confederation: "CONCACAF", ranking: 60, group: "K" }
      ]
    },
    L: {
      teams: [
        { name: "Netherlands", code: "NED", flag: "\ud83c\uddf3\ud83c\uddf1", confederation: "UEFA", ranking: 7, group: "L" },
        { name: "Chile", code: "CHI", flag: "\ud83c\udde8\ud83c\uddf1", confederation: "CONMEBOL", ranking: 26, group: "L" },
        { name: "Ivory Coast", code: "CIV", flag: "\ud83c\udde8\ud83c\uddee", confederation: "CAF", ranking: 38, group: "L" },
        { name: "China", code: "CHN", flag: "\ud83c\udde8\ud83c\uddf3", confederation: "AFC", ranking: 75, group: "L" }
      ]
    }
  },

  // Sample match schedule (key matches — full schedule generated dynamically)
  schedule: [
    // Matchday 1 - Group A
    { id: 1, group: "A", team1: "USA", team2: "NZL", date: "2026-06-11", time: "20:00", venue: "met", stage: "Group A", score1: null, score2: null },
    { id: 2, group: "A", team1: "COL", team2: "SEN", date: "2026-06-11", time: "17:00", venue: "merc", stage: "Group A", score1: null, score2: null },
    // Group B
    { id: 3, group: "B", team1: "MEX", team2: "PER", date: "2026-06-12", time: "18:00", venue: "azteca", stage: "Group B", score1: null, score2: null },
    { id: 4, group: "B", team1: "ECU", team2: "KSA", date: "2026-06-12", time: "15:00", venue: "nrg", stage: "Group B", score1: null, score2: null },
    // Group C
    { id: 5, group: "C", team1: "CAN", team2: "SCO", date: "2026-06-12", time: "20:00", venue: "bmo", stage: "Group C", score1: null, score2: null },
    { id: 6, group: "C", team1: "MAR", team2: "AUS", date: "2026-06-12", time: "12:00", venue: "sofi", stage: "Group C", score1: null, score2: null },
    // Group D
    { id: 7, group: "D", team1: "BRA", team2: "ALB", date: "2026-06-13", time: "20:00", venue: "sofi", stage: "Group D", score1: null, score2: null },
    { id: 8, group: "D", team1: "DEN", team2: "TUN", date: "2026-06-13", time: "17:00", venue: "linc", stage: "Group D", score1: null, score2: null },
    // Group E
    { id: 9, group: "E", team1: "ARG", team2: "NGA", date: "2026-06-13", time: "15:00", venue: "hard", stage: "Group E", score1: null, score2: null },
    { id: 10, group: "E", team1: "SUI", team2: "ECU2", date: "2026-06-13", time: "12:00", venue: "arrow", stage: "Group E", score1: null, score2: null },
    // Group F
    { id: 11, group: "F", team1: "FRA", team2: "BHR", date: "2026-06-14", time: "20:00", venue: "att", stage: "Group F", score1: null, score2: null },
    { id: 12, group: "F", team1: "URU", team2: "KOR", date: "2026-06-14", time: "17:00", venue: "lumen", stage: "Group F", score1: null, score2: null },
    // Group G
    { id: 13, group: "G", team1: "ESP", team2: "IDN", date: "2026-06-14", time: "15:00", venue: "levis", stage: "Group G", score1: null, score2: null },
    { id: 14, group: "G", team1: "CRO", team2: "CMR", date: "2026-06-14", time: "12:00", venue: "bbva", stage: "Group G", score1: null, score2: null },
    // Group H
    { id: 15, group: "H", team1: "ENG", team2: "CRC", date: "2026-06-15", time: "20:00", venue: "gill", stage: "Group H", score1: null, score2: null },
    { id: 16, group: "H", team1: "JPN", team2: "SRB", date: "2026-06-15", time: "17:00", venue: "bc", stage: "Group H", score1: null, score2: null },
    // Group I
    { id: 17, group: "I", team1: "POR", team2: "PAR", date: "2026-06-15", time: "15:00", venue: "nrg", stage: "Group I", score1: null, score2: null },
    { id: 18, group: "I", team1: "IRN", team2: "POL", date: "2026-06-15", time: "12:00", venue: "merc", stage: "Group I", score1: null, score2: null },
    // Group J
    { id: 19, group: "J", team1: "GER", team2: "UZB", date: "2026-06-16", time: "20:00", venue: "met", stage: "Group J", score1: null, score2: null },
    { id: 20, group: "J", team1: "ITA", team2: "EGY", date: "2026-06-16", time: "17:00", venue: "linc", stage: "Group J", score1: null, score2: null },
    // Group K
    { id: 21, group: "K", team1: "BEL", team2: "JAM", date: "2026-06-16", time: "15:00", venue: "hard", stage: "Group K", score1: null, score2: null },
    { id: 22, group: "K", team1: "AUT", team2: "ALG", date: "2026-06-16", time: "12:00", venue: "akron", stage: "Group K", score1: null, score2: null },
    // Group L
    { id: 23, group: "L", team1: "NED", team2: "CHN", date: "2026-06-17", time: "20:00", venue: "att", stage: "Group L", score1: null, score2: null },
    { id: 24, group: "L", team1: "CHI", team2: "CIV", date: "2026-06-17", time: "17:00", venue: "azteca", stage: "Group L", score1: null, score2: null },

    // ---- Matchday 2 (sample) ----
    { id: 25, group: "A", team1: "USA", team2: "COL", date: "2026-06-16", time: "20:00", venue: "met", stage: "Group A", score1: null, score2: null },
    { id: 26, group: "A", team1: "SEN", team2: "NZL", date: "2026-06-16", time: "17:00", venue: "linc", stage: "Group A", score1: null, score2: null },
    { id: 27, group: "B", team1: "MEX", team2: "ECU", date: "2026-06-17", time: "18:00", venue: "azteca", stage: "Group B", score1: null, score2: null },
    { id: 28, group: "B", team1: "KSA", team2: "PER", date: "2026-06-17", time: "15:00", venue: "bbva", stage: "Group B", score1: null, score2: null },
    { id: 29, group: "C", team1: "CAN", team2: "MAR", date: "2026-06-17", time: "20:00", venue: "bc", stage: "Group C", score1: null, score2: null },
    { id: 30, group: "C", team1: "AUS", team2: "SCO", date: "2026-06-17", time: "12:00", venue: "lumen", stage: "Group C", score1: null, score2: null },
    { id: 31, group: "D", team1: "BRA", team2: "DEN", date: "2026-06-18", time: "20:00", venue: "hard", stage: "Group D", score1: null, score2: null },
    { id: 32, group: "D", team1: "TUN", team2: "ALB", date: "2026-06-18", time: "15:00", venue: "nrg", stage: "Group D", score1: null, score2: null },
    { id: 33, group: "E", team1: "ARG", team2: "SUI", date: "2026-06-18", time: "17:00", venue: "att", stage: "Group E", score1: null, score2: null },
    { id: 34, group: "E", team1: "NGA", team2: "ECU2", date: "2026-06-18", time: "12:00", venue: "merc", stage: "Group E", score1: null, score2: null },
    { id: 35, group: "F", team1: "FRA", team2: "URU", date: "2026-06-19", time: "20:00", venue: "sofi", stage: "Group F", score1: null, score2: null },
    { id: 36, group: "F", team1: "KOR", team2: "BHR", date: "2026-06-19", time: "15:00", venue: "arrow", stage: "Group F", score1: null, score2: null },
    { id: 37, group: "G", team1: "ESP", team2: "CRO", date: "2026-06-19", time: "17:00", venue: "levis", stage: "Group G", score1: null, score2: null },
    { id: 38, group: "G", team1: "CMR", team2: "IDN", date: "2026-06-19", time: "12:00", venue: "akron", stage: "Group G", score1: null, score2: null },
    { id: 39, group: "H", team1: "ENG", team2: "JPN", date: "2026-06-20", time: "20:00", venue: "gill", stage: "Group H", score1: null, score2: null },
    { id: 40, group: "H", team1: "SRB", team2: "CRC", date: "2026-06-20", time: "15:00", venue: "bmo", stage: "Group H", score1: null, score2: null },
    { id: 41, group: "I", team1: "POR", team2: "IRN", date: "2026-06-20", time: "17:00", venue: "nrg", stage: "Group I", score1: null, score2: null },
    { id: 42, group: "I", team1: "POL", team2: "PAR", date: "2026-06-20", time: "12:00", venue: "linc", stage: "Group I", score1: null, score2: null },
    { id: 43, group: "J", team1: "GER", team2: "ITA", date: "2026-06-21", time: "20:00", venue: "met", stage: "Group J", score1: null, score2: null },
    { id: 44, group: "J", team1: "EGY", team2: "UZB", date: "2026-06-21", time: "15:00", venue: "merc", stage: "Group J", score1: null, score2: null },
    { id: 45, group: "K", team1: "BEL", team2: "AUT", date: "2026-06-21", time: "17:00", venue: "hard", stage: "Group K", score1: null, score2: null },
    { id: 46, group: "K", team1: "ALG", team2: "JAM", date: "2026-06-21", time: "12:00", venue: "azteca", stage: "Group K", score1: null, score2: null },
    { id: 47, group: "L", team1: "NED", team2: "CHI", date: "2026-06-22", time: "20:00", venue: "att", stage: "Group L", score1: null, score2: null },
    { id: 48, group: "L", team1: "CIV", team2: "CHN", date: "2026-06-22", time: "17:00", venue: "lumen", stage: "Group L", score1: null, score2: null },

    // ---- Matchday 3 ----
    { id: 49, group: "A", team1: "USA", team2: "SEN", date: "2026-06-21", time: "20:00", venue: "met", stage: "Group A", score1: null, score2: null },
    { id: 50, group: "A", team1: "COL", team2: "NZL", date: "2026-06-21", time: "20:00", venue: "merc", stage: "Group A", score1: null, score2: null },
    { id: 51, group: "B", team1: "MEX", team2: "KSA", date: "2026-06-22", time: "18:00", venue: "azteca", stage: "Group B", score1: null, score2: null },
    { id: 52, group: "B", team1: "ECU", team2: "PER", date: "2026-06-22", time: "18:00", venue: "akron", stage: "Group B", score1: null, score2: null },
    { id: 53, group: "C", team1: "CAN", team2: "AUS", date: "2026-06-22", time: "20:00", venue: "bmo", stage: "Group C", score1: null, score2: null },
    { id: 54, group: "C", team1: "MAR", team2: "SCO", date: "2026-06-22", time: "20:00", venue: "bc", stage: "Group C", score1: null, score2: null },
    { id: 55, group: "D", team1: "BRA", team2: "TUN", date: "2026-06-23", time: "20:00", venue: "sofi", stage: "Group D", score1: null, score2: null },
    { id: 56, group: "D", team1: "DEN", team2: "ALB", date: "2026-06-23", time: "20:00", venue: "nrg", stage: "Group D", score1: null, score2: null },
    { id: 57, group: "E", team1: "ARG", team2: "ECU2", date: "2026-06-23", time: "17:00", venue: "att", stage: "Group E", score1: null, score2: null },
    { id: 58, group: "E", team1: "SUI", team2: "NGA", date: "2026-06-23", time: "17:00", venue: "hard", stage: "Group E", score1: null, score2: null },
    { id: 59, group: "F", team1: "FRA", team2: "KOR", date: "2026-06-24", time: "20:00", venue: "levis", stage: "Group F", score1: null, score2: null },
    { id: 60, group: "F", team1: "URU", team2: "BHR", date: "2026-06-24", time: "20:00", venue: "arrow", stage: "Group F", score1: null, score2: null },
    { id: 61, group: "G", team1: "ESP", team2: "CMR", date: "2026-06-24", time: "17:00", venue: "bbva", stage: "Group G", score1: null, score2: null },
    { id: 62, group: "G", team1: "CRO", team2: "IDN", date: "2026-06-24", time: "17:00", venue: "gill", stage: "Group G", score1: null, score2: null },
    { id: 63, group: "H", team1: "ENG", team2: "SRB", date: "2026-06-25", time: "20:00", venue: "linc", stage: "Group H", score1: null, score2: null },
    { id: 64, group: "H", team1: "JPN", team2: "CRC", date: "2026-06-25", time: "20:00", venue: "bmo", stage: "Group H", score1: null, score2: null },
    { id: 65, group: "I", team1: "POR", team2: "POL", date: "2026-06-25", time: "17:00", venue: "nrg", stage: "Group I", score1: null, score2: null },
    { id: 66, group: "I", team1: "IRN", team2: "PAR", date: "2026-06-25", time: "17:00", venue: "merc", stage: "Group I", score1: null, score2: null },
    { id: 67, group: "J", team1: "GER", team2: "EGY", date: "2026-06-26", time: "20:00", venue: "att", stage: "Group J", score1: null, score2: null },
    { id: 68, group: "J", team1: "ITA", team2: "UZB", date: "2026-06-26", time: "20:00", venue: "met", stage: "Group J", score1: null, score2: null },
    { id: 69, group: "K", team1: "BEL", team2: "ALG", date: "2026-06-26", time: "17:00", venue: "hard", stage: "Group K", score1: null, score2: null },
    { id: 70, group: "K", team1: "AUT", team2: "JAM", date: "2026-06-26", time: "17:00", venue: "akron", stage: "Group K", score1: null, score2: null },
    { id: 71, group: "L", team1: "NED", team2: "CIV", date: "2026-06-27", time: "20:00", venue: "sofi", stage: "Group L", score1: null, score2: null },
    { id: 72, group: "L", team1: "CHI", team2: "CHN", date: "2026-06-27", time: "20:00", venue: "lumen", stage: "Group L", score1: null, score2: null },

    // ---- Knockout Stage Placeholders ----
    // Round of 32 (matches 73-88)
    { id: 73, group: null, team1: "1A", team2: "3C/D", date: "2026-06-28", time: "17:00", venue: "met", stage: "Round of 32", score1: null, score2: null },
    { id: 74, group: null, team1: "2A", team2: "2C", date: "2026-06-28", time: "20:00", venue: "sofi", stage: "Round of 32", score1: null, score2: null },
    { id: 75, group: null, team1: "1B", team2: "3A/E", date: "2026-06-28", time: "14:00", venue: "azteca", stage: "Round of 32", score1: null, score2: null },
    { id: 76, group: null, team1: "2B", team2: "2D", date: "2026-06-29", time: "17:00", venue: "att", stage: "Round of 32", score1: null, score2: null },
    { id: 77, group: null, team1: "1C", team2: "3B/F", date: "2026-06-29", time: "20:00", venue: "bc", stage: "Round of 32", score1: null, score2: null },
    { id: 78, group: null, team1: "2E", team2: "2G", date: "2026-06-29", time: "14:00", venue: "nrg", stage: "Round of 32", score1: null, score2: null },
    { id: 79, group: null, team1: "1D", team2: "3G/H", date: "2026-06-30", time: "17:00", venue: "hard", stage: "Round of 32", score1: null, score2: null },
    { id: 80, group: null, team1: "2F", team2: "2H", date: "2026-06-30", time: "20:00", venue: "levis", stage: "Round of 32", score1: null, score2: null },
    { id: 81, group: null, team1: "1E", team2: "3I/J", date: "2026-06-30", time: "14:00", venue: "merc", stage: "Round of 32", score1: null, score2: null },
    { id: 82, group: null, team1: "1F", team2: "3K/L", date: "2026-07-01", time: "17:00", venue: "arrow", stage: "Round of 32", score1: null, score2: null },
    { id: 83, group: null, team1: "2I", team2: "2K", date: "2026-07-01", time: "20:00", venue: "linc", stage: "Round of 32", score1: null, score2: null },
    { id: 84, group: null, team1: "1G", team2: "3E/F", date: "2026-07-01", time: "14:00", venue: "bbva", stage: "Round of 32", score1: null, score2: null },
    { id: 85, group: null, team1: "1H", team2: "3A/B", date: "2026-07-02", time: "17:00", venue: "gill", stage: "Round of 32", score1: null, score2: null },
    { id: 86, group: null, team1: "2J", team2: "2L", date: "2026-07-02", time: "20:00", venue: "bmo", stage: "Round of 32", score1: null, score2: null },
    { id: 87, group: null, team1: "1I", team2: "3G/H", date: "2026-07-02", time: "14:00", venue: "akron", stage: "Round of 32", score1: null, score2: null },
    { id: 88, group: null, team1: "1J", team2: "1K", date: "2026-07-03", time: "17:00", venue: "lumen", stage: "Round of 32", score1: null, score2: null },

    // Round of 16 (matches 89-96)
    { id: 89, group: null, team1: "W73", team2: "W74", date: "2026-07-04", time: "17:00", venue: "met", stage: "Round of 16", score1: null, score2: null },
    { id: 90, group: null, team1: "W75", team2: "W76", date: "2026-07-04", time: "20:00", venue: "att", stage: "Round of 16", score1: null, score2: null },
    { id: 91, group: null, team1: "W77", team2: "W78", date: "2026-07-05", time: "17:00", venue: "sofi", stage: "Round of 16", score1: null, score2: null },
    { id: 92, group: null, team1: "W79", team2: "W80", date: "2026-07-05", time: "20:00", venue: "hard", stage: "Round of 16", score1: null, score2: null },
    { id: 93, group: null, team1: "W81", team2: "W82", date: "2026-07-06", time: "17:00", venue: "levis", stage: "Round of 16", score1: null, score2: null },
    { id: 94, group: null, team1: "W83", team2: "W84", date: "2026-07-06", time: "20:00", venue: "nrg", stage: "Round of 16", score1: null, score2: null },
    { id: 95, group: null, team1: "W85", team2: "W86", date: "2026-07-07", time: "17:00", venue: "merc", stage: "Round of 16", score1: null, score2: null },
    { id: 96, group: null, team1: "W87", team2: "W88", date: "2026-07-07", time: "20:00", venue: "linc", stage: "Round of 16", score1: null, score2: null },

    // Quarter-Finals (matches 97-100)
    { id: 97, group: null, team1: "W89", team2: "W90", date: "2026-07-09", time: "17:00", venue: "met", stage: "Quarter-Final", score1: null, score2: null },
    { id: 98, group: null, team1: "W91", team2: "W92", date: "2026-07-09", time: "20:00", venue: "att", stage: "Quarter-Final", score1: null, score2: null },
    { id: 99, group: null, team1: "W93", team2: "W94", date: "2026-07-10", time: "17:00", venue: "levis", stage: "Quarter-Final", score1: null, score2: null },
    { id: 100, group: null, team1: "W95", team2: "W96", date: "2026-07-10", time: "20:00", venue: "gill", stage: "Quarter-Final", score1: null, score2: null },

    // Semi-Finals (matches 101-102)
    { id: 101, group: null, team1: "W97", team2: "W98", date: "2026-07-14", time: "20:00", venue: "att", stage: "Semi-Final", score1: null, score2: null },
    { id: 102, group: null, team1: "W99", team2: "W100", date: "2026-07-15", time: "20:00", venue: "sofi", stage: "Semi-Final", score1: null, score2: null },

    // 3rd Place
    { id: 103, group: null, team1: "L101", team2: "L102", date: "2026-07-18", time: "17:00", venue: "hard", stage: "3rd Place Play-off", score1: null, score2: null },

    // FINAL
    { id: 104, group: null, team1: "W101", team2: "W102", date: "2026-07-19", time: "20:00", venue: "met", stage: "Final", score1: null, score2: null }
  ],

  // World Cup history
  history: [
    { year: 1930, host: "Uruguay", winner: "Uruguay", runnerUp: "Argentina", topScorer: "Guillermo Stabile (8)", teams: 13, final: "Uruguay 4-2 Argentina" },
    { year: 1934, host: "Italy", winner: "Italy", runnerUp: "Czechoslovakia", topScorer: "Oldrich Nejedly (5)", teams: 16, final: "Italy 2-1 Czechoslovakia (AET)" },
    { year: 1938, host: "France", winner: "Italy", runnerUp: "Hungary", topScorer: "Leonidas (7)", teams: 15, final: "Italy 4-2 Hungary" },
    { year: 1950, host: "Brazil", winner: "Uruguay", runnerUp: "Brazil", topScorer: "Ademir (8)", teams: 13, final: "Uruguay 2-1 Brazil" },
    { year: 1954, host: "Switzerland", winner: "West Germany", runnerUp: "Hungary", topScorer: "Sandor Kocsis (11)", teams: 16, final: "West Germany 3-2 Hungary" },
    { year: 1958, host: "Sweden", winner: "Brazil", runnerUp: "Sweden", topScorer: "Just Fontaine (13)", teams: 16, final: "Brazil 5-2 Sweden" },
    { year: 1962, host: "Chile", winner: "Brazil", runnerUp: "Czechoslovakia", topScorer: "Garrincha & others (4)", teams: 16, final: "Brazil 3-1 Czechoslovakia" },
    { year: 1966, host: "England", winner: "England", runnerUp: "West Germany", topScorer: "Eusebio (9)", teams: 16, final: "England 4-2 West Germany (AET)" },
    { year: 1970, host: "Mexico", winner: "Brazil", runnerUp: "Italy", topScorer: "Gerd Muller (10)", teams: 16, final: "Brazil 4-1 Italy" },
    { year: 1974, host: "West Germany", winner: "West Germany", runnerUp: "Netherlands", topScorer: "Grzegorz Lato (7)", teams: 16, final: "West Germany 2-1 Netherlands" },
    { year: 1978, host: "Argentina", winner: "Argentina", runnerUp: "Netherlands", topScorer: "Mario Kempes (6)", teams: 16, final: "Argentina 3-1 Netherlands (AET)" },
    { year: 1982, host: "Spain", winner: "Italy", runnerUp: "West Germany", topScorer: "Paolo Rossi (6)", teams: 24, final: "Italy 3-1 West Germany" },
    { year: 1986, host: "Mexico", winner: "Argentina", runnerUp: "West Germany", topScorer: "Gary Lineker (6)", teams: 24, final: "Argentina 3-2 West Germany" },
    { year: 1990, host: "Italy", winner: "West Germany", runnerUp: "Argentina", topScorer: "Salvatore Schillaci (6)", teams: 24, final: "West Germany 1-0 Argentina" },
    { year: 1994, host: "United States", winner: "Brazil", runnerUp: "Italy", topScorer: "Hristo Stoichkov & Oleg Salenko (6)", teams: 24, final: "Brazil 0-0 Italy (3-2 pens)" },
    { year: 1998, host: "France", winner: "France", runnerUp: "Brazil", topScorer: "Davor Suker (6)", teams: 32, final: "France 3-0 Brazil" },
    { year: 2002, host: "South Korea/Japan", winner: "Brazil", runnerUp: "Germany", topScorer: "Ronaldo (8)", teams: 32, final: "Brazil 2-0 Germany" },
    { year: 2006, host: "Germany", winner: "Italy", runnerUp: "France", topScorer: "Miroslav Klose (5)", teams: 32, final: "Italy 1-1 France (5-3 pens)" },
    { year: 2010, host: "South Africa", winner: "Spain", runnerUp: "Netherlands", topScorer: "Thomas Muller (5)", teams: 32, final: "Spain 1-0 Netherlands (AET)" },
    { year: 2014, host: "Brazil", winner: "Germany", runnerUp: "Argentina", topScorer: "James Rodriguez (6)", teams: 32, final: "Germany 1-0 Argentina (AET)" },
    { year: 2018, host: "Russia", winner: "France", runnerUp: "Croatia", topScorer: "Harry Kane (6)", teams: 32, final: "France 4-2 Croatia" },
    { year: 2022, host: "Qatar", winner: "Argentina", runnerUp: "France", topScorer: "Kylian Mbappe (8)", teams: 32, final: "Argentina 3-3 France (4-2 pens)" }
  ],

  // Stats data
  stats: {
    mostWins: [
      { country: "Brazil", wins: 5, years: "1958, 1962, 1970, 1994, 2002" },
      { country: "Germany", wins: 4, years: "1954, 1974, 1990, 2014" },
      { country: "Italy", wins: 4, years: "1934, 1938, 1982, 2006" },
      { country: "Argentina", wins: 3, years: "1978, 1986, 2022" },
      { country: "France", wins: 2, years: "1998, 2018" },
      { country: "Uruguay", wins: 2, years: "1930, 1950" },
      { country: "England", wins: 1, years: "1966" },
      { country: "Spain", wins: 1, years: "2010" }
    ],
    allTimeTopScorers: [
      { name: "Miroslav Klose", country: "Germany", goals: 16 },
      { name: "Ronaldo", country: "Brazil", goals: 15 },
      { name: "Gerd Muller", country: "Germany", goals: 14 },
      { name: "Just Fontaine", country: "France", goals: 13 },
      { name: "Kylian Mbappe", country: "France", goals: 12 },
      { name: "Lionel Messi", country: "Argentina", goals: 13 },
      { name: "Pele", country: "Brazil", goals: 12 },
      { name: "Jurgen Klinsmann", country: "Germany", goals: 11 },
      { name: "Sandor Kocsis", country: "Hungary", goals: 11 },
      { name: "Gabriel Batistuta", country: "Argentina", goals: 10 }
    ],
    mostAppearances: [
      { name: "Lionel Messi", country: "Argentina", apps: 26 },
      { name: "Miroslav Klose", country: "Germany", apps: 24 },
      { name: "Lothar Matthaus", country: "Germany", apps: 25 },
      { name: "Paolo Maldini", country: "Italy", apps: 23 },
      { name: "Cristiano Ronaldo", country: "Portugal", apps: 22 }
    ],
    recordAttendance: { match: "1950 Final (Uruguay vs Brazil)", venue: "Maracana, Rio de Janeiro", attendance: "173,850" },
    mostGoalsInTournament: { tournament: "1998 France", goals: 171 },
    fastestGoal: { player: "Hakan Sukur", time: "11 seconds", match: "Turkey vs South Korea, 2002" }
  }
};

// Helper: get team by code
function getTeamByCode(code) {
  for (const g of Object.values(WC_DATA.groups)) {
    const team = g.teams.find(t => t.code === code);
    if (team) return team;
  }
  return null;
}

// Helper: get venue by id
function getVenueById(id) {
  return WC_DATA.venues.find(v => v.id === id);
}

// Helper: format date
function formatDate(dateStr) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

// Helper: get country flag emoji fallback
function getFlag(code) {
  const team = getTeamByCode(code);
  return team ? team.flag : '';
}
