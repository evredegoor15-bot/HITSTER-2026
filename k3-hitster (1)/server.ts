import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { K3_SONGS } from "./src/data/songs.ts";
import { GENERAL_SONGS } from "./src/data/general_songs.ts";

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// Enable CORS for Netlify and cross-origin frontend support
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Helper function to normalize text for lenient spelling comparisons
function normalizeString(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Remove accents
    .replace(/[^a-z0-9]/g, "") // Keep only alphanumeric
    .trim();
}

// Memory database for rooms
interface Player {
  id: string;
  name: string;
  score: number;
  lastPoints: number;
  lastGuess?: {
    year: number;
    artist: string;
    title: string;
    isArtistCorrect: boolean;
    isTitleCorrect: boolean;
    yearDiff: number;
    pointsFromYear: number;
    pointsFromBonus: number;
  };
}

interface Room {
  code: string;
  theme: 'k3' | 'algemeen';
  mode: 'classic' | 'timeline';
  status: 'lobby' | 'playing' | 'revealed';
  hostId: string;
  players: Record<string, Player>;
  songs: any[];
  currentSongIndex: number;
  lastArtist?: string;
  currentSongGuesses: Record<string, { year: number; artist: string; title: string }>;
  currentYearOptions: number[];
  createdAt: number;
}

const rooms: Record<string, Room> = {};

// Clean up stale rooms (older than 4 hours)
setInterval(() => {
  const now = Date.now();
  Object.keys(rooms).forEach(code => {
    if (now - rooms[code].createdAt > 4 * 60 * 60 * 1000) {
      delete rooms[code];
    }
  });
}, 30 * 60 * 1000);

// API Endpoints for Multiplayer

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", activeRooms: Object.keys(rooms).length });
});

// Helper function to shuffle and ensure no consecutive artists are back-to-back
function shuffleAndDeDuplicateArtists(songs: any[]): any[] {
  const artists = new Set(songs.map(s => s.artist));
  if (songs.length < 3 || artists.size <= 1) {
    return [...songs].sort(() => Math.random() - 0.5);
  }

  let attempts = 0;
  while (attempts < 50) {
    let pool = [...songs].sort(() => Math.random() - 0.5);
    let result: any[] = [];
    let ok = true;

    while (pool.length > 0) {
      const lastSong = result[result.length - 1];
      if (!lastSong) {
        result.push(pool.pop()!);
      } else {
        const diffArtistIdx = pool.findIndex(s => s.artist !== lastSong.artist);
        if (diffArtistIdx !== -1) {
          result.push(pool.splice(diffArtistIdx, 1)[0]);
        } else {
          result.push(...pool);
          pool = [];
          ok = false;
        }
      }
    }

    if (ok) {
      return result;
    }
    attempts++;
  }

  return [...songs].sort(() => Math.random() - 0.5);
}

// Helper function to generate a randomized range of 6 consecutive years containing the correct year
function generateNeighboringYears(correctYear: number, theme: 'k3' | 'algemeen'): number[] {
  const isK3 = theme === 'k3';
  const minYear = isK3 ? 1998 : 1960;
  const maxYear = 2026;
  
  let validStartYears: number[] = [];
  for (let offset = 0; offset < 6; offset++) {
    const startYear = correctYear - offset;
    if (startYear >= minYear && startYear + 5 <= maxYear) {
      validStartYears.push(startYear);
    }
  }
  
  let startYear = correctYear - 2;
  if (validStartYears.length > 0) {
    const randomIndex = Math.floor(Math.random() * validStartYears.length);
    startYear = validStartYears[randomIndex];
  }
  
  startYear = Math.max(minYear, Math.min(maxYear - 5, startYear));
  
  const years: number[] = [];
  for (let i = 0; i < 6; i++) {
    years.push(startYear + i);
  }
  return years;
}

// Create Room
app.post("/api/rooms", (req, res) => {
  const { theme, mode } = req.body;
  const roomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
  const hostId = "host_" + Math.random().toString(36).substring(2, 9);

  // Load selected pool of songs
  let songPool = theme === 'k3' ? [...K3_SONGS] : [...GENERAL_SONGS];
  
  // Shuffle pool avoiding consecutive duplicate artists
  const shuffledSongs = shuffleAndDeDuplicateArtists(songPool);

  rooms[roomCode] = {
    code: roomCode,
    theme: theme || 'k3',
    mode: mode || 'classic',
    status: 'lobby',
    hostId,
    players: {},
    songs: shuffledSongs,
    currentSongIndex: 0,
    currentSongGuesses: {},
    currentYearOptions: shuffledSongs[0] ? generateNeighboringYears(shuffledSongs[0].year, theme || 'k3') : [],
    createdAt: Date.now()
  };

  res.json({
    roomCode,
    hostId,
    theme: rooms[roomCode].theme,
    mode: rooms[roomCode].mode
  });
});

// Join Room
app.post("/api/rooms/join", (req, res) => {
  const { roomCode, name } = req.body;
  
  if (!roomCode) {
    return res.status(400).json({ error: "Roomcode is verplicht" });
  }

  const cleanCode = roomCode.toUpperCase().trim();
  const room = rooms[cleanCode];

  if (!room) {
    return res.status(404).json({ error: "Spel niet gevonden met deze code." });
  }

  const playerId = "player_" + Math.random().toString(36).substring(2, 9);
  
  room.players[playerId] = {
    id: playerId,
    name: name || `Speler ${Object.keys(room.players).length + 1}`,
    score: 0,
    lastPoints: 0
  };

  res.json({
    playerId,
    name: room.players[playerId].name,
    roomCode: cleanCode
  });
});

// Start round / Next round
app.post("/api/rooms/:roomCode/start-round", (req, res) => {
  const { roomCode } = req.params;
  const { hostId } = req.body;
  const room = rooms[roomCode];

  if (!room) return res.status(404).json({ error: "Room not found" });
  if (room.hostId !== hostId) return res.status(403).json({ error: "Not authorized" });

  // Select next song, respecting the no-consecutive-artist-rule if possible!
  let nextIndex = room.status === 'lobby' ? 0 : room.currentSongIndex + 1;

  if (nextIndex >= room.songs.length) {
    // If we run out, reshuffle them
    room.songs = [...(room.theme === 'k3' ? K3_SONGS : GENERAL_SONGS)].sort(() => Math.random() - 0.5);
    nextIndex = 0;
  }

  // Attempt to avoid consecutive artists
  if (room.lastArtist && room.songs[nextIndex]) {
    let candidateIndex = nextIndex;
    let foundAlternative = false;

    // Look ahead for an alternative artist
    for (let i = candidateIndex; i < room.songs.length; i++) {
      if (normalizeString(room.songs[i].artist) !== normalizeString(room.lastArtist)) {
        // Swap current candidate with this one
        const temp = room.songs[candidateIndex];
        room.songs[candidateIndex] = room.songs[i];
        room.songs[i] = temp;
        foundAlternative = true;
        break;
      }
    }
  }

  room.currentSongIndex = nextIndex;
  room.status = 'playing';
  room.currentSongGuesses = {};
  room.currentYearOptions = generateNeighboringYears(room.songs[nextIndex].year, room.theme);
  
  // Clear players' last guesses ready for the next round
  Object.keys(room.players).forEach(pId => {
    room.players[pId].lastPoints = 0;
    room.players[pId].lastGuess = undefined;
  });

  res.json({ success: true, currentSongIndex: room.currentSongIndex });
});

// Submit Guess
app.post("/api/rooms/:roomCode/submit-guess", (req, res) => {
  const { roomCode } = req.params;
  const { playerId, year, artist, title } = req.body;
  const room = rooms[roomCode];

  if (!room) return res.status(404).json({ error: "Room not found" });
  if (!room.players[playerId]) return res.status(403).json({ error: "Player not in room" });

  room.currentSongGuesses[playerId] = {
    year: parseInt(year),
    artist: (artist || "").trim(),
    title: (title || "").trim()
  };

  res.json({ success: true });
});

// Reveal Answer and Calculate Scores (Proximity + bonus points)
app.post("/api/rooms/:roomCode/reveal", (req, res) => {
  const { roomCode } = req.params;
  const { hostId } = req.body;
  const room = rooms[roomCode];

  if (!room) return res.status(404).json({ error: "Room not found" });
  if (room.hostId !== hostId) return res.status(403).json({ error: "Not authorized" });

  const currentSong = room.songs[room.currentSongIndex];
  if (!currentSong) return res.status(400).json({ error: "No active song" });

  room.lastArtist = currentSong.artist;

  // List of player IDs who submitted guesses
  const playerIdsWithGuesses = Object.keys(room.currentSongGuesses);

  // 1. Calculate base proximity score for each player
  const playerProximityData = playerIdsWithGuesses.map(pId => {
    const guess = room.currentSongGuesses[pId];
    const diff = Math.abs(guess.year - currentSong.year);
    
    // Proximity point brackets
    let proximityBaseScore = 5; // Default score for participating
    if (diff === 0) proximityBaseScore = 100;
    else if (diff === 1) proximityBaseScore = 75;
    else if (diff === 2) proximityBaseScore = 50;
    else if (diff === 3) proximityBaseScore = 30;
    else if (diff === 4) proximityBaseScore = 15;

    return {
      id: pId,
      diff,
      proximityBaseScore,
      guess
    };
  });

  // 2. Sort by difference ascending (closest guess first)
  playerProximityData.sort((a, b) => a.diff - b.diff);

  // 3. Award proximity points scaled by rank (closest gets 100%, 2nd gets 75%, 3rd gets 50%, etc.)
  playerProximityData.forEach((data, index) => {
    const pId = data.id;
    const player = room.players[pId];
    const guess = data.guess;

    let rankMultiplier = 1.0;
    if (index === 0) rankMultiplier = 1.0;
    else if (index === 1) rankMultiplier = 0.75;
    else if (index === 2) rankMultiplier = 0.50;
    else if (index === 3) rankMultiplier = 0.35;
    else rankMultiplier = 0.20;

    const pointsFromYear = Math.round(data.proximityBaseScore * rankMultiplier);

    // 4. Bonus Points for guessing Artist and/or Title
    const isArtistCorrect = normalizeString(guess.artist).length > 0 &&
      (normalizeString(currentSong.artist).includes(normalizeString(guess.artist)) || 
       normalizeString(guess.artist).includes(normalizeString(currentSong.artist)));

    const isTitleCorrect = normalizeString(guess.title).length > 0 &&
      (normalizeString(currentSong.title).includes(normalizeString(guess.title)) || 
       normalizeString(guess.title).includes(normalizeString(currentSong.title)));

    let pointsFromBonus = 0;
    if (isArtistCorrect) pointsFromBonus += 25;
    if (isTitleCorrect) pointsFromBonus += 25;

    const totalRoundPoints = pointsFromYear + pointsFromBonus;

    // Apply points to player score
    player.score += totalRoundPoints;
    player.lastPoints = totalRoundPoints;

    player.lastGuess = {
      year: guess.year,
      artist: guess.artist,
      title: guess.title,
      isArtistCorrect,
      isTitleCorrect,
      yearDiff: data.diff,
      pointsFromYear,
      pointsFromBonus
    };
  });

  room.status = 'revealed';

  res.json({ success: true, song: currentSong });
});

// Restart Room Game
app.post("/api/rooms/:roomCode/restart", (req, res) => {
  const { roomCode } = req.params;
  const { hostId } = req.body;
  const room = rooms[roomCode];

  if (!room) return res.status(404).json({ error: "Room not found" });
  if (room.hostId !== hostId) return res.status(403).json({ error: "Not authorized" });

  room.status = 'lobby';
  room.currentSongIndex = 0;
  room.currentSongGuesses = {};
  
  // Reset all players scores to 0
  Object.keys(room.players).forEach(pId => {
    room.players[pId].score = 0;
    room.players[pId].lastPoints = 0;
    room.players[pId].lastGuess = undefined;
  });

  res.json({ success: true });
});

// Get Room state (polled by host and clients)
app.get("/api/rooms/:roomCode", (req, res) => {
  const { roomCode } = req.params;
  const { playerId } = req.query;
  const room = rooms[roomCode];

  if (!room) {
    return res.status(404).json({ error: "Room not found" });
  }

  // Hide sensitive details from players while playing to prevent inspect-panel cheating
  const song = room.songs[room.currentSongIndex];
  let sanitizedSong = null;

  if (song) {
    if (room.status === 'revealed' || playerId === room.hostId) {
      // Reveal everything
      sanitizedSong = {
        ...song,
        yearOptions: room.currentYearOptions || [],
      };
    } else {
      // Mask answer parameters for active guessing players
      sanitizedSong = {
        id: song.id,
        previewUrl: song.previewUrl,
        yearOptions: room.currentYearOptions || [],
        // Host streams audio, but let's send previewUrl to player in case they need sync cues
      };
    }
  }

  res.json({
    code: room.code,
    theme: room.theme,
    mode: room.mode,
    status: room.status,
    currentSongIndex: room.currentSongIndex,
    totalSongs: room.songs.length,
    song: sanitizedSong,
    players: Object.values(room.players),
    hasGuessed: Object.keys(room.currentSongGuesses),
    // Map of which playerIds have submitted a guess already
    isHost: playerId === room.hostId
  });
});

// Mount Vite Dev Server or Production Static Handlers
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
