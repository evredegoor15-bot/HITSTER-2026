/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Trophy, 
  Calendar, 
  ListOrdered, 
  Music, 
  History,
  CheckCircle2,
  XCircle,
  X,
  Volume2,
  Zap,
  Star,
  Info,
  Smartphone,
  Copy,
  Check
} from 'lucide-react';
import { K3_SONGS } from './data/songs.ts';
import { GENERAL_SONGS } from './data/general_songs.ts';
import { Song, GameMode, GameState, ScoreState } from './types.ts';

// Component imports
import ThemeSelector from './components/ThemeSelector.tsx';
import BackgroundEffects from './components/BackgroundEffects.tsx';
import MultiplayerHost from './components/MultiplayerHost.tsx';
import MultiplayerPlayer from './components/MultiplayerPlayer.tsx';

// Helper function to shuffle and ensure no consecutive artists are back-to-back
function shuffleAndDeDuplicateArtists(songs: Song[]): Song[] {
  const artists = new Set(songs.map(s => s.artist));
  if (songs.length < 3 || artists.size <= 1) {
    return [...songs].sort(() => Math.random() - 0.5);
  }

  let attempts = 0;
  while (attempts < 50) {
    let pool = [...songs].sort(() => Math.random() - 0.5);
    let result: Song[] = [];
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

export default function App() {
  const [theme, setTheme] = useState<'k3' | 'algemeen'>('k3');
  const [mode, setMode] = useState<GameMode | 'multiplayer-host' | 'multiplayer-player'>('multiplayer-player');
  const [isAdminUnlocked, setIsAdminUnlocked] = useState(false);
  const [gameState, setGameState] = useState<GameState>('idle');
  const [score, setScore] = useState<ScoreState>({ current: 0, high: 0, streak: 0, multiplier: 1 });
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [shuffledSongs, setShuffledSongs] = useState<Song[]>([]);
  const [timeline, setTimeline] = useState<Song[]>([]);
  const [history, setHistory] = useState<{ song: Song; correct: boolean; guessedYear?: number }[]>([]);
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [showHelp, setShowHelp] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Highscore persistence per theme
  const [highscores, setHighscores] = useState<{ k3: number; algemeen: number }>({ k3: 0, algemeen: 0 });

  // Multiplayer States
  const [roomCode, setRoomCode] = useState<string>('');
  const [hostId, setHostId] = useState<string | null>(null);
  const [playerId, setPlayerId] = useState<string | null>(null);
  const [playerName, setPlayerName] = useState<string | null>(null);
  const [roomState, setRoomState] = useState<any>(null);
  const [joinPrefilledCode, setJoinPrefilledCode] = useState<string>('');

  const currentSong = shuffledSongs[currentSongIndex];

  const yearOptions = useMemo(() => {
    if (!currentSong) return [];
    return generateNeighboringYears(currentSong.year, theme);
  }, [currentSong?.id, theme]);

  // Load highscores from localStorage
  useEffect(() => {
    const hsK3 = parseInt(localStorage.getItem('highscore_k3') || '0');
    const hsAlg = parseInt(localStorage.getItem('highscore_algemeen') || '0');
    setHighscores({ k3: hsK3, algemeen: hsAlg });
  }, []);

  // Update active singleplayer highscore when theme switches
  useEffect(() => {
    const activeHigh = theme === 'k3' ? highscores.k3 : highscores.algemeen;
    setScore(prev => ({ ...prev, high: activeHigh }));
  }, [theme, highscores]);

  // Read URL query params for easy QR code or link joins
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const joinCode = params.get('join');
    if (joinCode) {
      window.history.replaceState({}, document.title, window.location.pathname);
      setJoinPrefilledCode(joinCode.toUpperCase());
      setMode('multiplayer-player');
    }
  }, []);

  // Autoplay Effect for Singleplayer
  useEffect(() => {
    if (gameState === 'playing' && currentSong?.previewUrl) {
      const timer = setTimeout(() => {
        const audio = document.getElementById('song-preview') as HTMLAudioElement;
        if (audio) {
          audio.play().catch(e => console.log('Autoplay blocked:', e));
        }
      }, 600); // Wait for transitions to finish
      return () => clearTimeout(timer);
    }
  }, [currentSong, gameState]);

  // Singleplayer Start Game function
  const startSingleplayerGame = (selectedTheme: 'k3' | 'algemeen', selectedMode: GameMode) => {
    setTheme(selectedTheme);
    const pool = selectedTheme === 'k3' ? [...K3_SONGS] : [...GENERAL_SONGS];
    const shuffled = shuffleAndDeDuplicateArtists(pool);
    setShuffledSongs(shuffled);
    setMode(selectedMode);
    setGameState('playing');
    setScore(prev => ({ 
      current: 0, 
      high: selectedTheme === 'k3' ? highscores.k3 : highscores.algemeen, 
      streak: 0, 
      multiplier: 1 
    }));
    setCurrentSongIndex(0);
    setHistory([]);
    setFeedback(null);
    
    if (selectedMode === 'timeline') {
      setTimeline([shuffled[0]]);
      setCurrentSongIndex(1);
    }
  };

  // Helper to get backend API base URL
  const getApiBase = () => {
    return (import.meta as any).env?.VITE_API_URL || '';
  };

  // Host Game Creator
  const hostGame = async (selectedTheme: 'k3' | 'algemeen', selectedMode: 'classic' | 'timeline') => {
    try {
      setTheme(selectedTheme);
      const res = await fetch(`${getApiBase()}/api/rooms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: selectedTheme, mode: selectedMode })
      });
      const data = await res.json();
      if (data.roomCode) {
        setRoomCode(data.roomCode);
        setHostId(data.hostId);
        setPlayerId(null);
        setPlayerName(null);
        setMode('multiplayer-host');
        // Fetch room state immediately
        fetchRoomState(data.roomCode, data.hostId);
      }
    } catch (e) {
      console.error('Error hosting room:', e);
    }
  };

  // Join Game Player
  const joinGame = async (code: string, name: string) => {
    try {
      const res = await fetch(`${getApiBase()}/api/rooms/join`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ roomCode: code, name })
      });
      
      if (!res.ok) {
        return null;
      }

      const data = await res.json();
      if (data.playerId) {
        setRoomCode(data.roomCode);
        setPlayerId(data.playerId);
        setPlayerName(data.name);
        setHostId(null);
        setMode('multiplayer-player');
        
        // Fetch room state immediately
        await fetchRoomState(data.roomCode, data.playerId);
        return data;
      }
      return null;
    } catch (e) {
      console.error('Error joining room:', e);
      return null;
    }
  };

  // Poll room state helper
  const fetchRoomState = async (code: string, pIdOrHostId: string) => {
    try {
      const res = await fetch(`${getApiBase()}/api/rooms/${code}?playerId=${pIdOrHostId}`);
      if (!res.ok) {
        if (res.status === 404) {
          leaveRoom();
        }
        return;
      }
      const data = await res.json();
      setRoomState(data);
      if (data.theme) setTheme(data.theme);
    } catch (e) {
      console.error('Error fetching room state:', e);
    }
  };

  // Poll room state interval
  useEffect(() => {
    if (!roomCode) return;
    const activeId = hostId || playerId;
    if (!activeId) return;

    const interval = setInterval(() => {
      fetchRoomState(roomCode, activeId);
    }, 1500);

    return () => clearInterval(interval);
  }, [roomCode, hostId, playerId]);

  // Host Action: Start round
  const handleHostStartRound = async () => {
    if (!roomCode || !hostId) return;
    try {
      await fetch(`${getApiBase()}/api/rooms/${roomCode}/start-round`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hostId })
      });
      fetchRoomState(roomCode, hostId);
    } catch (e) {
      console.error(e);
    }
  };

  // Host Action: Reveal answer
  const handleHostReveal = async () => {
    if (!roomCode || !hostId) return;
    try {
      await fetch(`${getApiBase()}/api/rooms/${roomCode}/reveal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hostId })
      });
      fetchRoomState(roomCode, hostId);
    } catch (e) {
      console.error(e);
    }
  };

  // Host Action: Restart game
  const handleHostRestart = async () => {
    if (!roomCode || !hostId) return;
    try {
      await fetch(`${getApiBase()}/api/rooms/${roomCode}/restart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hostId })
      });
      fetchRoomState(roomCode, hostId);
    } catch (e) {
      console.error(e);
    }
  };

  // Player Action: Submit guess
  const handlePlayerSubmitGuess = async (year: number, artist: string, title: string) => {
    if (!roomCode || !playerId) return;
    try {
      await fetch(`${getApiBase()}/api/rooms/${roomCode}/submit-guess`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ playerId, year, artist, title })
      });
      fetchRoomState(roomCode, playerId);
    } catch (e) {
      console.error(e);
    }
  };

  // Leave room / Exit to main menu
  const leaveRoom = () => {
    const wasHost = !!hostId;
    setRoomCode('');
    setHostId(null);
    setPlayerId(null);
    setPlayerName(null);
    setRoomState(null);
    if (wasHost) {
      setMode('menu');
    } else {
      setMode('multiplayer-player');
    }
  };

  const resetToMenu = () => {
    setGameState('idle');
    setMode('menu');
    setFeedback(null);
    setIsPlaying(false);
  };

  const updateHighscore = (newScore: number) => {
    if (theme === 'k3') {
      if (newScore > highscores.k3) {
        localStorage.setItem('highscore_k3', newScore.toString());
        setHighscores(prev => ({ ...prev, k3: newScore }));
      }
    } else {
      if (newScore > highscores.algemeen) {
        localStorage.setItem('highscore_algemeen', newScore.toString());
        setHighscores(prev => ({ ...prev, algemeen: newScore }));
      }
    }
  };

  const getRandomFeedback = (correct: boolean, year?: number) => {
    const correctMessages = [
      'MAGISCH! Dat is spot-on.',
      'ICONISCH! Je bent een kenner.',
      theme === 'k3' ? 'PERFECT! K3 zou trots zijn.' : 'PERFECT! Wat een hit-kennis.',
      'SUPER! Helemaal juist.',
      'FANTASTISCH! Je hebt het in je vingers.',
      'GEWELDIG! Dat klopt precies.',
      'WAUW! Wat een geheugen.'
    ];
    const wrongMessages = [
      `BIJNA! Het was ${year}.`,
      `JAMMER! Deze is uit ${year}.`,
      `OEPS! Net niet, het was ${year}.`,
      `VOLGENDE KEER BETER! Het was ${year}.`,
      `NET MIS! Dit liedje is van ${year}.`,
      `HET WAS... ${year}!`,
      `STUKSKE MIS! Het jaar was ${year}.`
    ];

    if (correct) {
      return correctMessages[Math.floor(Math.random() * correctMessages.length)];
    } else {
      return wrongMessages[Math.floor(Math.random() * wrongMessages.length)];
    }
  };

  const handleCorrectGuess = () => {
    const newStreak = score.streak + 1;
    const newScore = score.current + (100 * (newStreak > 5 ? 2 : 1));
    const finalHigh = Math.max(score.high, newScore);
    
    setScore({
      ...score,
      current: newScore,
      streak: newStreak,
      high: finalHigh
    });
    updateHighscore(newScore);
  };

  const handleWrongGuess = () => {
    setScore({ ...score, streak: 0 });
  };

  const handleClassicGuess = (year: number) => {
    const isCorrect = year === currentSong.year;
    if (isCorrect) handleCorrectGuess();
    else handleWrongGuess();
    
    setHistory([{ song: currentSong, correct: isCorrect, guessedYear: year }, ...history]);
    setFeedback({
      correct: isCorrect,
      message: getRandomFeedback(isCorrect, currentSong.year)
    });
    setGameState('feedback');
  };

  const handleTimelinePlace = (index: number) => {
    const newTimeline = [...timeline];
    newTimeline.splice(index, 0, currentSong);
    const isSorted = newTimeline.every((song, i) => i === 0 || song.year >= newTimeline[i - 1].year);
    
    if (isSorted) {
      handleCorrectGuess();
      setTimeline(newTimeline);
      setHistory([{ song: currentSong, correct: true }, ...history]);
      setFeedback({ correct: true, message: getRandomFeedback(true) });
    } else {
      handleWrongGuess();
      setHistory([{ song: currentSong, correct: false }, ...history]);
      setFeedback({ correct: false, message: getRandomFeedback(false, currentSong.year) });
    }
    setGameState('feedback');
  };

  const nextRound = () => {
    setIsPlaying(false);
    setGameState('playing');
    setFeedback(null);
    
    setTimeout(() => {
      if (currentSongIndex + 1 >= shuffledSongs.length) {
        setGameState('gameover');
      } else {
        setCurrentSongIndex(prev => prev + 1);
      }
    }, 400);
  };

  return (
    <div className="min-h-screen w-full bg-[#020617] relative flex flex-col font-sans overflow-x-hidden">
      {/* Background visualizer effects */}
      <BackgroundEffects theme={theme} />
      
      {/* Navbar section */}
      <Navbar 
        mode={mode} 
        onBack={resetToMenu} 
        scoreState={score} 
        showHelp={() => setShowHelp(true)} 
        currentSongIndex={currentSongIndex}
        totalSongs={shuffledSongs.length}
        gameState={gameState}
        theme={theme}
        isAdminUnlocked={isAdminUnlocked}
      />

      <main className="flex-grow z-10 w-full px-4 pt-24 pb-12 flex flex-col items-center justify-start md:justify-center">
        <AnimatePresence mode="wait">
          {/* MENU / THEME SELECTOR SCREEN */}
          {mode === 'menu' && (
            <ThemeSelector 
              onSelectSingleplayer={startSingleplayerGame}
              onSelectHost={hostGame}
              onSelectJoin={() => setMode('multiplayer-player')}
              highscore={theme === 'k3' ? highscores.k3 : highscores.algemeen}
            />
          )}

          {/* MULTIPLAYER HOST SCREEN */}
          {mode === 'multiplayer-host' && roomState && (
            <MultiplayerHost 
              roomCode={roomCode}
              hostId={hostId!}
              roomState={roomState}
              theme={theme}
              onStartRound={handleHostStartRound}
              onReveal={handleHostReveal}
              onRestart={handleHostRestart}
              onLeave={leaveRoom}
            />
          )}

          {/* MULTIPLAYER PLAYER CLIENT SCREEN */}
          {mode === 'multiplayer-player' && (
            <MultiplayerPlayer 
              initialRoomCode={joinPrefilledCode}
              onJoin={joinGame}
              onSubmitGuess={handlePlayerSubmitGuess}
              onUnlockAdmin={() => {
                setIsAdminUnlocked(true);
                setMode('menu');
              }}
              roomState={roomState}
              playerId={playerId}
              playerName={playerName}
              theme={theme}
              onLeave={leaveRoom}
            />
          )}

          {/* SINGLEPLAYER GAMEPLAY SCREEN */}
          {(mode === 'classic' || mode === 'timeline') && gameState !== 'gameover' && (
            <motion.div 
              key="gameplay"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-5xl flex flex-col lg:flex-row gap-6 md:gap-8 items-center justify-start lg:justify-center h-[calc(100vh-7rem)] lg:h-auto overflow-y-auto lg:overflow-visible py-4 px-2 custom-scrollbar lg:custom-scrollbar-none"
            >
              <PlayerCard 
                song={currentSong} 
                gameState={gameState} 
                isPlaying={isPlaying}
                setIsPlaying={setIsPlaying}
                theme={theme}
              />

              <div className="w-full max-w-lg lg:flex-1 space-y-6">
                <AnimatePresence mode="wait">
                  {gameState === 'playing' ? (
                    <motion.div
                      key="input"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="w-full"
                    >
                      {mode === 'classic' ? (
                        <ClassicInput theme={theme} onGuess={handleClassicGuess} yearOptions={yearOptions} />
                      ) : (
                        <TimelineInput theme={theme} timeline={timeline} onPlace={handleTimelinePlace} />
                      )}
                    </motion.div>
                  ) : (
                    <motion.div
                      key="feedback"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="w-full space-y-6"
                    >
                      <FeedbackDisplay theme={theme} feedback={feedback!} onNext={nextRound} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {/* GAME OVER SCREEN */}
          {gameState === 'gameover' && (
            <GameOverScreen 
              score={score} 
              history={history} 
              onRestart={() => setMode('menu')} 
              theme={theme}
            />
          )}
        </AnimatePresence>
      </main>

      {/* RULES / INSTRUCTION MODAL */}
      <AnimatePresence>
        {showHelp && (
          <HelpModal theme={theme} onClose={() => setShowHelp(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}

// --- Sub-components ---

const Navbar = ({ mode, onBack, scoreState, showHelp, currentSongIndex, totalSongs, gameState, theme, isAdminUnlocked }: { 
  mode: GameMode | 'multiplayer-host' | 'multiplayer-player', 
  onBack: () => void, 
  scoreState: ScoreState,
  showHelp: () => void,
  currentSongIndex: number,
  totalSongs: number,
  gameState: GameState,
  theme: 'k3' | 'algemeen',
  isAdminUnlocked?: boolean
}) => {
  const isK3 = theme === 'k3';
  const songsRemaining = totalSongs - currentSongIndex;
  
  return (
    <header className="fixed top-0 inset-x-0 h-20 px-6 flex items-center justify-between z-50 pointer-events-none">
      <div className="flex items-center gap-4 pointer-events-auto">
        {(mode !== 'menu' && (mode !== 'multiplayer-player' || isAdminUnlocked)) && (
          <button 
            onClick={onBack}
            className="glass-dark w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
            title="Terug naar menu"
          >
            <X className="w-5 h-5 text-white/70" />
          </button>
        )}
        <div 
          className="flex items-center gap-2 group cursor-pointer" 
          onClick={() => {
            if (isAdminUnlocked || mode !== 'multiplayer-player') {
              onBack();
            }
          }}
        >
          <div className={`${isK3 ? 'bg-pink-500 shadow-[0_0_15px_rgba(236,72,153,0.4)]' : 'bg-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.4)]'} p-2 rounded-xl rotate-3 group-hover:rotate-6 transition-transform`}>
            <Music className="w-5 h-5 text-white" />
          </div>
          <span className={`font-display text-xl font-black italic tracking-tighter uppercase ${isK3 ? 'neon-glow-pink' : 'neon-glow-purple text-purple-400'}`}>
            HITSTER
          </span>
        </div>
      </div>

      {mode !== 'menu' && mode !== 'multiplayer-host' && mode !== 'multiplayer-player' && (
        <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
          {totalSongs > 0 && gameState !== 'gameover' && (
            <div className="glass-dark px-3 sm:px-4 h-10 rounded-full flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-white/90">
              <span className="text-white/40 uppercase tracking-[0.05em] text-[9px] font-mono hidden xs:inline">Nog te gaan:</span>
              <span className={`font-mono text-xs sm:text-sm ${isK3 ? 'text-pink-400' : 'text-purple-400'} font-extrabold`}>{songsRemaining}</span>
            </div>
          )}

          <div className="glass-dark px-3 sm:px-4 h-10 rounded-full flex items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-1 sm:gap-1.5 border-r border-white/10 pr-2.5 sm:pr-3">
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-yellow-400 fill-yellow-400" />
              <span className="font-mono text-xs sm:text-sm font-bold">{scoreState.streak}x</span>
            </div>
            <div className="flex items-center gap-1 sm:gap-1.5">
              <Trophy className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} />
              <span className="font-mono text-xs sm:text-sm font-bold tracking-tight">{scoreState.current}</span>
            </div>
          </div>
          <button 
            onClick={showHelp}
            className="glass-dark w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Info className="w-5 h-5 text-white/70" />
          </button>
        </div>
      )}
    </header>
  );
};

function PlayerCard({ song, gameState, isPlaying, setIsPlaying, theme }: { 
  song: Song, 
  gameState: GameState, 
  isPlaying: boolean,
  setIsPlaying: (p: boolean) => void,
  theme: 'k3' | 'algemeen'
}) {
  const isK3 = theme === 'k3';
  const accentColor = isK3 ? 'text-pink-500' : 'text-purple-400';
  const bgGlow = isK3 ? 'bg-pink-500 shadow-[0_0_40px_rgba(236,72,153,0.4)]' : 'bg-purple-500 shadow-[0_0_40px_rgba(168,85,247,0.4)]';
  const borderGlow = isK3 ? 'shadow-[0_0_60px_rgba(236,72,153,0.15)]' : 'shadow-[0_0_60px_rgba(168,85,247,0.15)]';
  const lineAccent = isK3 ? 'bg-pink-500' : 'bg-purple-500';

  // Dynamic text size for title so long single-word titles like "Antwoordapparaat" fit perfectly within the album cover boundaries
  const titleLength = song?.title?.length ?? 0;
  let titleClass = "text-2xl md:text-3xl leading-none";
  if (titleLength > 15) {
    titleClass = "text-sm sm:text-base md:text-lg break-words leading-snug font-black uppercase";
  } else if (titleLength > 12) {
    titleClass = "text-lg sm:text-xl md:text-2xl break-words leading-tight font-black uppercase";
  }

  return (
    <div className="relative w-full max-w-[280px] sm:max-w-[360px] aspect-[4/5] perspective-1000 transform-gpu flex-shrink-0">
      <motion.div 
        animate={{ rotateY: gameState === 'feedback' ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="w-full h-full relative"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* FRONT: Player */}
        <div className="absolute inset-0 glass-dark rounded-[3rem] border border-white/10 flex flex-col items-center justify-between p-8 overflow-hidden backface-hidden">
          {/* Background blurred cover */}
          {song?.artworkUrl && (
            <div className="absolute inset-0 opacity-10 blur-3xl scale-150 -z-10">
              <img src={song.artworkUrl} alt="" className="w-full h-full object-cover" />
            </div>
          )}

          <div className="w-full flex justify-between items-start">
            <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md">
              <Volume2 className="w-4 h-4 text-white/50" />
            </div>
            <div className="text-[9px] font-black tracking-[0.4em] uppercase text-white/20">
              {isK3 ? 'K3 HITSTER ARCHIEF' : 'HITSTER ARCHIEF'}
            </div>
          </div>

          <div className="flex flex-col items-center gap-8 relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const audio = document.getElementById('song-preview') as HTMLAudioElement;
                if (!audio) return;
                if (isPlaying) audio.pause();
                else audio.play().catch(() => {});
              }}
              className={`w-32 h-32 rounded-[2.8rem] flex items-center justify-center transition-all relative overflow-hidden group ${
                isPlaying 
                  ? 'bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.4)]' 
                  : bgGlow + ' text-white'
              }`}
            >
              {isPlaying ? (
                <div className="absolute inset-0 flex items-center justify-center gap-1.5">
                  {[1, 2, 3, 4].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ height: [12, 28, 12] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                      className={`w-1.5 ${isK3 ? 'bg-pink-500' : 'bg-purple-500'} rounded-full`}
                    />
                  ))}
                </div>
              ) : (
                <Play className="w-14 h-14 fill-current ml-2" />
              )}
            </motion.button>
            <audio 
              id="song-preview" 
              src={song?.previewUrl} 
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
            />
          </div>

          <div className="w-full text-center space-y-4">
            <div className="flex flex-col items-center gap-2">
              <span className={`text-[10px] font-black tracking-[0.4em] uppercase ${accentColor}`}>Klaar om te raden?</span>
              <div className="h-1 w-16 bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                   animate={isPlaying ? { x: ["-100%", "100%"] } : { x: "-100%" }}
                   transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                   className={`h-full w-full ${lineAccent}`}
                />
              </div>
            </div>
            <p className="text-white/30 text-[9px] uppercase font-bold tracking-[0.2em]">Luister naar het liedje</p>
          </div>
        </div>

        {/* BACK: Reveal */}
        <div 
          className={`absolute inset-0 glass-dark rounded-[3rem] border border-white/10 flex flex-col items-stretch p-3 overflow-hidden backface-hidden ${borderGlow}`}
          style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <div className="flex-grow rounded-[2.5rem] overflow-hidden relative shadow-inner flex flex-col">
            {song?.artworkUrl ? (
              <img src={song.artworkUrl} alt={song.title} className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <div className="absolute inset-0 w-full h-full bg-slate-900/40 flex items-center justify-center text-white/25 text-5xl font-black italic">CD</div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
            
            <div className="relative mt-auto p-6 flex flex-col items-center text-center gap-1">
              <span className={`text-[9px] font-black uppercase tracking-[0.5em] ${accentColor} mb-1`}>Onthuld</span>
              <h3 className={`font-black italic uppercase mb-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] text-white ${titleClass}`}>
                {song?.title}
              </h3>
              
              {/* Optional Artist display for Algemeen theme */}
              {!isK3 && song?.artist && (
                <p className="text-white/60 font-medium text-xs tracking-wide mb-3 leading-none truncate max-w-full uppercase">{song?.artist}</p>
              )}

              <div className="flex items-center gap-3">
                <div className={`px-6 py-2 ${lineAccent} text-white rounded-full text-base font-black uppercase tracking-[0.2em] shadow-lg`}>
                  {song?.year}
                </div>
                <button 
                  onClick={() => {
                    const audio = document.getElementById('song-preview') as HTMLAudioElement;
                    if (audio) { audio.currentTime = 0; audio.play().catch(() => {}); }
                  }}
                  className="bg-white/10 backdrop-blur-md p-3 rounded-full border border-white/10 hover:bg-white/20 transition-all active:scale-90"
                  title="Opnieuw afspelen"
                >
                  <RotateCcw className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ClassicInput({ theme, onGuess, yearOptions }: { theme: 'k3' | 'algemeen', onGuess: (year: number) => void, yearOptions: number[] }) {
  const isK3 = theme === 'k3';
  const hasOptions = yearOptions && yearOptions.length > 0;
  const minYear = hasOptions ? yearOptions[0] : (isK3 ? 1998 : 1960);
  const maxYear = hasOptions ? yearOptions[yearOptions.length - 1] : 2026;
  const defaultYear = isK3 ? 2005 : 2000;
  
  const [value, setValue] = useState(defaultYear);

  // Sync value when yearOptions changes
  useEffect(() => {
    if (hasOptions) {
      setValue(yearOptions[Math.floor(yearOptions.length / 2)]);
    } else {
      setValue(defaultYear);
    }
  }, [yearOptions, theme]);

  const activeColorText = isK3 ? 'neon-glow-pink' : 'neon-glow-purple text-purple-400';
  const activeColorBtn = isK3 ? 'bg-pink-500 hover:bg-pink-600 shadow-pink-500/20' : 'bg-purple-500 hover:bg-purple-600 shadow-purple-500/20';

  const yearsList = hasOptions ? yearOptions : (isK3 
    ? [1999, 2002, 2005, 2008, 2011, 2014, 2017, 2020, 2023, 2026]
    : [1960, 1970, 1980, 1990, 2000, 2010, 2015, 2020, 2023, 2026]);

  return (
    <div className="space-y-10 w-full">
      <div className="text-center">
        <label className="text-white/30 text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">Kies uit nabijgelegen jaartallen</label>
        <div className={`text-6xl sm:text-8xl font-black italic tracking-tighter text-white tabular-nums leading-none drop-shadow-2xl ${activeColorText}`}>
          {value}
        </div>
      </div>

      <div className="space-y-6">
        <input 
          type="range" 
          min={minYear} 
          max={maxYear} 
          step={1} 
          value={value} 
          onChange={(e) => setValue(parseInt(e.target.value))}
          className="w-full h-3 bg-white/5 rounded-full appearance-none cursor-pointer border border-white/5 shadow-inner"
          style={{
            accentColor: isK3 ? '#ec4899' : '#a855f7'
          }}
        />
        
        {/* Quick select grids */}
        <div className={`grid ${hasOptions ? 'grid-cols-6 sm:grid-cols-6' : 'grid-cols-5 sm:grid-cols-5'} gap-2`}>
          {yearsList.map(y => (
            <button 
              key={y} 
              type="button"
              onClick={() => setValue(y)}
              className={`h-11 rounded-xl text-xs font-black transition-all ${
                value === y 
                  ? `${isK3 ? 'bg-pink-500 text-white shadow-lg' : 'bg-purple-500 text-white shadow-lg'} scale-105 z-10` 
                  : 'glass text-white/40 hover:bg-white/10'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      <button 
        onClick={() => onGuess(value)}
        className={`w-full h-16 bg-white hover:text-white hover:${activeColorBtn} text-black rounded-3xl font-black text-xl uppercase italic tracking-tighter transition-all shadow-xl active:scale-[0.98] group`}
      >
        RAAD HET JAAR
      </button>
    </div>
  );
}

function TimelineInput({ theme, timeline, onPlace }: { theme: 'k3' | 'algemeen', timeline: Song[], onPlace: (i: number) => void }) {
  return (
    <div className="space-y-6 w-full py-4 max-h-[50vh] overflow-y-auto pr-2 custom-scrollbar">
      <div className="flex flex-col gap-3">
        <DropZone theme={theme} onClick={() => onPlace(0)} label="Oudste Release" icon={<RotateCcw className="w-3 h-3 rotate-180" />} />
        
        {timeline.map((song, i) => (
          <div key={song.id} className="space-y-3">
            <div className="glass px-5 py-4 rounded-2xl flex items-center justify-between border-white/5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-white/5 overflow-hidden border border-white/10 flex-shrink-0">
                  {song.artworkUrl ? (
                    <img src={song.artworkUrl} className="w-full h-full object-cover opacity-60" alt="" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] bg-slate-800 text-white/20 font-black">CD</div>
                  )}
                </div>
                <div className="min-w-0">
                  <div className="font-bold text-sm tracking-tight text-white/80 truncate">{song.title}</div>
                  {theme === 'algemeen' && song.artist && (
                    <div className="text-[10px] text-white/40 font-semibold uppercase truncate">{song.artist}</div>
                  )}
                </div>
              </div>
              <div className={`px-3 py-1 bg-white/10 rounded-full font-mono text-[10px] font-bold ${theme === 'k3' ? 'text-pink-400' : 'text-purple-400'} tracking-widest shrink-0`}>
                {song.year}
              </div>
            </div>
            <DropZone theme={theme} onClick={() => onPlace(i + 1)} label={i === timeline.length - 1 ? "Nieuwste Release" : "Tussen de nummers"} icon={<Zap className="w-3 h-3" />} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DropZone({ theme, onClick, label, icon }: { theme: 'k3' | 'algemeen', onClick: () => void, label: string, icon: any }) {
  const isK3 = theme === 'k3';
  const hoverStyle = isK3 
    ? 'hover:text-pink-500 hover:border-pink-500/40 hover:bg-pink-500/5' 
    : 'hover:text-purple-400 hover:border-purple-400/40 hover:bg-purple-500/5';

  return (
    <button 
      onClick={onClick}
      className={`w-full h-14 border border-dashed border-white/10 rounded-2xl text-white/30 transition-all flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest ${hoverStyle}`}
    >
      {label}
    </button>
  );
}

function FeedbackDisplay({ theme, feedback, onNext }: { theme: 'k3' | 'algemeen', feedback: { correct: boolean, message: string }, onNext: () => void }) {
  const isK3 = theme === 'k3';
  return (
    <div className="space-y-8 flex flex-col items-center">
      <motion.div 
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        className={`w-full glass-dark p-8 rounded-[2.5rem] border-2 text-center ${
          feedback.correct 
            ? 'border-green-500/20' 
            : isK3 ? 'border-pink-500/20' : 'border-purple-500/20'
        }`}
      >
        <div className="flex flex-col items-center gap-4">
          <h2 className={`font-display text-3xl font-black uppercase italic ${
            feedback.correct 
              ? 'text-green-500' 
              : isK3 ? 'text-pink-500' : 'text-purple-400'
          }`}>
            {feedback.correct ? 'ICONISCH!' : 'JAMMER!'}
          </h2>
          <p className="text-white/60 font-medium text-lg leading-tight max-w-xs mx-auto">{feedback.message}</p>
        </div>
      </motion.div>

      <button 
        onClick={onNext} 
        className="w-full h-16 glass text-white rounded-3xl font-black text-xl uppercase italic tracking-tighter transition-all hover:bg-white/10 cursor-pointer"
      >
        VOLGENDE RONDE
      </button>
    </div>
  );
}

function GameOverScreen({ score, history, onRestart, theme }: { score: ScoreState, history: any[], onRestart: () => void, theme: 'k3' | 'algemeen' }) {
  const isK3 = theme === 'k3';
  const totalPlayed = history.length;
  const correctGuesses = history.filter(h => h.correct).length;
  const accuracy = totalPlayed > 0 ? Math.round((correctGuesses / totalPlayed) * 100) : 0;

  let badgeTitle = "BEGINNEND SPELER";
  let badgeDesc = isK3 
    ? "Je herkent de K3 deuntjes vast wel, maar de tijdlijn is nog wat mysterieus! Oefen nog een keer."
    : "Je bent de hitlijsten nog aan het verkennen. Geen zorgen, oefening baart kunst!";
  
  if (accuracy >= 90) {
    badgeTitle = isK3 ? "K3 LEGEND / KEIZER" : "ULTIEME HITMASTER";
    badgeDesc = isK3 
      ? "Absoluut fenomenaal! Jij kent elk K3 tijdperk uit je hoofd. Superfan-niveau!"
      : "Fenomenaal! Jij bent een levende muziek-encyclopedie. Niets ontgaat jou!";
  } else if (accuracy >= 65) {
    badgeTitle = isK3 ? "K3 SUPERFAN" : "GOUDEN POPKENNER";
    badgeDesc = isK3 
      ? "Jij mag jezelf een échte kenner noemen. Hanne, Marthe, Julia en de klassieke albums hebben geen geheimen!"
      : "Indrukwekkend! Je herkent de hits heel snel en plaatst ze vrijwel moeiteloos in de tijd.";
  } else if (accuracy >= 40) {
    badgeTitle = isK3 ? "K3 SFEERBEHEERDER" : "SFEERMAKERS RADIO";
    badgeDesc = isK3 
      ? "Gezellig! Je kent een hele hoop klassiekers en danst vrolijk mee met de hits."
      : "Lekker bezig! Je kent veel radio-klassiekers en de sfeer zit er goed in.";
  }

  const lineAccent = isK3 ? 'text-pink-500 font-extrabold' : 'text-purple-400 font-extrabold';
  const headerGlow = isK3 ? 'drop-shadow-[0_0_20px_rgba(236,72,153,0.4)]' : 'drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="w-full max-w-4xl space-y-8 overflow-y-auto max-h-[calc(100vh-7rem)] pb-12 px-2 custom-scrollbar"
    >
      <div className="text-center space-y-2 mt-4">
        <motion.div
          animate={{ scale: [1, 1.02, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <h2 className={`text-5xl sm:text-7xl font-sans font-black italic uppercase leading-none text-white tracking-tighter ${headerGlow}`}>
            GEWELDIG GESPEELD!
          </h2>
        </motion.div>
        <p className="text-white/50 text-[10px] sm:text-xs uppercase tracking-[0.3em] font-medium font-mono">
          JOUW SPEEL-SUMMARY
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* SCORE CELL */}
        <div className="glass-dark p-6 sm:p-8 rounded-[2rem] border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <Trophy className={`w-8 h-8 ${isK3 ? 'text-pink-500' : 'text-purple-400'} mb-3`} />
          <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">Eindscore</span>
          <span className={`text-4xl sm:text-5xl font-black italic tracking-tighter text-white mt-1`}>
            {score.current}
          </span>
          <span className="text-[10px] text-white/30 tracking-widest font-mono mt-2">All-Time Record: {score.high}</span>
        </div>

        {/* ACCURACY CELL */}
        <div className="glass-dark p-6 sm:p-8 rounded-[2rem] border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <Zap className="w-8 h-8 text-yellow-400 mb-3 animate-bounce" />
          <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">Nauwkeurigheid</span>
          <span className="text-4xl sm:text-5xl font-black italic tracking-tighter text-white mt-1">
            {accuracy}%
          </span>
          <span className="text-[10px] text-white/30 tracking-widest font-mono mt-2">
            {correctGuesses} van de {totalPlayed} goed
          </span>
        </div>

        {/* WRAPPED BADGE CELL */}
        <div className="glass-dark p-6 sm:p-8 rounded-[2rem] border border-white/10 flex flex-col items-center justify-center text-center relative overflow-hidden group">
          <Star className={`w-8 h-8 ${isK3 ? 'text-pink-400' : 'text-purple-400'} mb-3`} />
          <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.2em]">Jouw Status</span>
          <span className="text-lg sm:text-xl font-black italic tracking-tight text-white mt-1 font-display uppercase leading-tight">
            {badgeTitle}
          </span>
          <span className="text-[10px] text-white/40 font-medium px-4 mt-2 max-w-xs block leading-snug">
            {badgeDesc}
          </span>
        </div>
      </div>

      {/* History Tracklist */}
      {history.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-display text-lg sm:text-xl font-black italic uppercase tracking-wider text-white/80 px-2 flex items-center gap-2">
            <History className={`w-5 h-5 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} />
            Liedjes Overzicht ({totalPlayed})
          </h3>
          <div className="space-y-2.5">
            {history.map((record, idx) => (
              <div 
                key={idx} 
                className={`glass-dark p-4 rounded-2xl flex items-center justify-between border-l-4 transition-all hover:bg-white/5 gap-3 ${
                  record.correct ? 'border-l-green-500 border-white/5' : isK3 ? 'border-l-pink-500 border-white/5' : 'border-l-purple-500 border-white/5'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-white/5 overflow-hidden border border-white/10 flex-shrink-0 relative">
                    {record.song?.artworkUrl ? (
                      <img src={record.song.artworkUrl} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-white/10 text-xs">CD</div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs sm:text-sm tracking-tight text-white truncate">{record.song?.title}</h4>
                    <p className="text-white/40 text-[10px] uppercase tracking-wider font-semibold font-mono truncate">
                      {record.correct ? (
                        <span className="text-green-500">Correct Geraden</span>
                      ) : record.guessedYear ? (
                        <span>Jouw gok: <strong className="text-white/50">{record.guessedYear}</strong> vs <strong className={lineAccent}>{record.song?.year}</strong></span>
                      ) : (
                        <span>Onjuist geplaatst — Jaar was <strong className={lineAccent}>{record.song?.year}</strong></span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="px-2.5 py-0.5 bg-white/5 border border-white/10 rounded-full font-mono text-[10px] font-bold text-white/80 tracking-wider">
                    {record.song?.year}
                  </span>
                  {record.correct ? (
                    <CheckCircle2 className="w-5 h-5 text-green-500 fill-green-500/10 flex-shrink-0" />
                  ) : (
                    <XCircle className={`w-5 h-5 ${isK3 ? 'text-pink-500' : 'text-purple-400'} fill-transparent flex-shrink-0`} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Styled Replay & Menu buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 shrink-0">
        <button 
          onClick={onRestart} 
          className="flex-grow h-14 bg-white text-black hover:bg-pink-500 hover:text-white rounded-[2rem] font-black text-base sm:text-lg uppercase italic tracking-wider transition-all duration-300 shadow-xl flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-5 h-5" />
          OPNIEUW SPELEN
        </button>
        <button 
          onClick={() => window.location.reload()} 
          className="h-14 sm:h-14 px-8 glass text-white/80 hover:text-white hover:bg-white/10 rounded-[2rem] font-black text-xs sm:text-sm uppercase italic tracking-wider transition-all duration-300 cursor-pointer"
        >
          HOOFDMENU
        </button>
      </div>
    </motion.div>
  );
}

function HelpModal({ theme, onClose }: { theme: 'k3' | 'algemeen', onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'rules' | 'mobile'>('rules');
  const [copied, setCopied] = useState(false);
  const isK3 = theme === 'k3';

  const gameUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(gameUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const accentBtn = isK3 ? 'bg-pink-500 text-white' : 'bg-purple-500 text-white';

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />
      
      <motion.div 
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="glass-dark w-full max-w-lg rounded-[2.5rem] border border-white/10 relative z-10 flex flex-col max-h-[85vh] overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="p-6 pb-4 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Music className={`w-5 h-5 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} />
            <h3 className="font-display text-xl sm:text-2xl font-black uppercase italic tracking-tight text-white">
              HITSTER SPEL INFO
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors text-white/50 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="grid grid-cols-2 bg-white/5 border-b border-white/5 p-1 shrink-0">
          <button
            onClick={() => setActiveTab('rules')}
            className={`py-3 text-xs font-black uppercase tracking-wider rounded-2xl transition-all ${
              activeTab === 'rules' 
                ? accentBtn
                : 'text-white/40 hover:text-white/80 hover:bg-white/5'
            }`}
          >
            Spelregels
          </button>
          <button
            onClick={() => setActiveTab('mobile')}
            className={`py-3 text-xs font-black uppercase tracking-wider rounded-2xl transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'mobile' 
                ? accentBtn
                : 'text-white/40 hover:text-white/80 hover:bg-white/5'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Op de telefoon
          </button>
        </div>

        {/* Interactive Content (Scrollable) */}
        <div className="p-6 overflow-y-auto custom-scrollbar flex-grow space-y-6 text-sm text-white/70 leading-relaxed">
          <AnimatePresence mode="wait">
            {activeTab === 'rules' ? (
              <motion.div
                key="rules-tab"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
                className="space-y-5"
              >
                <div className="space-y-2">
                  <h4 className="text-white font-black uppercase text-xs tracking-wider flex items-center gap-2">
                    <Calendar className={`w-4 h-4 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} />
                    Klassiek Speltype
                  </h4>
                  <p className="text-white/60">
                    Luister naar het geluidsfragment van het liedje en gebruik de schuifbalk om het exacte jaartal van uitgave te raden. Druk daarna op <strong className="text-white">Raad het jaar</strong> om te controleren of je goed zit!
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-white font-black uppercase text-xs tracking-wider flex items-center gap-2">
                    <ListOrdered className={`w-4 h-4 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} />
                    Tijdlijn Speltype
                  </h4>
                  <p className="text-white/60">
                    Bouw je eigen chronologische tijdlijn! Luister naar de track en kies waar dit nummer past in verhouding tot de nummers die al geplaatst zijn. Sleep is niet nodig: klik simpelweg op een van de <strong className={isK3 ? 'text-pink-400' : 'text-purple-400'}>tussenpozen</strong> om hem daar in te voegen.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-white font-black uppercase text-xs tracking-wider flex items-center gap-2">
                    <Zap className="w-4 h-4 text-yellow-400" />
                    Streaks & Vermenigvuldigers
                  </h4>
                  <p className="text-white/60">
                    Als je achter elkaar het goede jaartal of de juiste chronologische orde kiest, gaat je streak omhoog! Vanaf 5x streak verdubbelen je verdiende punten per ronde.
                  </p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="mobile-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-6 flex flex-col items-center"
              >
                {/* QR Code section */}
                <div className="bg-[#0b0e1e] p-4 rounded-3xl border border-white/5 flex flex-col items-center text-center shadow-inner gap-3 relative group">
                  <div className="w-44 h-44 flex items-center justify-center bg-white rounded-2xl overflow-hidden p-1.5 shadow-xl relative">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=${isK3 ? 'ec4899' : 'a855f7'}&data=${encodeURIComponent(gameUrl)}`} 
                      alt="Hitster QR Code" 
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${isK3 ? 'text-pink-400' : 'text-purple-400'}`}>Scan met je camera</span>
                </div>

                {/* Copier link button */}
                <div className="w-full space-y-2">
                  <span className="text-white/40 text-[9px] uppercase tracking-widest block text-center font-bold">Of deel de weblink</span>
                  <button
                    onClick={handleCopyLink}
                    className="w-full py-3 px-4 glass rounded-2xl flex items-center justify-between border-white/10 hover:bg-white/10 transition-all font-mono text-xs text-white max-w-sm mx-auto cursor-pointer"
                  >
                    <span className="truncate pr-4 select-all text-white/50">{gameUrl}</span>
                    <span className={`flex-shrink-0 flex items-center gap-1.5 font-bold uppercase text-[10px] tracking-wider leading-none ${isK3 ? 'text-pink-400' : 'text-purple-400'}`}>
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-400" />
                          <span className="text-green-400">Gekopieerd!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Kopieer</span>
                        </>
                      )}
                    </span>
                  </button>
                </div>

                {/* App Installation guides */}
                <div className="w-full border-t border-white/5 pt-5 space-y-4">
                  <h4 className="text-white font-black uppercase text-xs tracking-wider text-center">
                    Zet Hitster als App op je Telefoon
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* iOS Guide */}
                    <div className="glass-dark p-4 rounded-2xl border border-white/5 space-y-2">
                      <div className="flex items-center gap-2 font-black text-xs text-white uppercase">
                        <span className="p-1 bg-white/10 rounded-lg text-white">Apple iOS</span>
                      </div>
                      <ol className="list-decimal list-inside text-xs text-white/50 space-y-1 pl-1">
                        <li>Open de link in <strong className="text-white/80">Safari</strong></li>
                        <li>Tik onderaan op de <strong className="text-white/80">Delen-knop</strong> (vierkant met pijl)</li>
                        <li>Kies <strong className={`${isK3 ? 'text-pink-400' : 'text-purple-400'} font-bold`}>Zet op beginscherm</strong></li>
                      </ol>
                    </div>

                    {/* Android Guide */}
                    <div className="glass-dark p-4 rounded-2xl border border-white/5 space-y-2">
                      <div className="flex items-center gap-2 font-black text-xs text-white uppercase">
                        <span className="p-1 bg-white/10 rounded-lg text-white">Android</span>
                      </div>
                      <ol className="list-decimal list-inside text-xs text-white/50 space-y-1 pl-1">
                        <li>Open de link in <strong className="text-white/80">Chrome</strong></li>
                        <li>Tik rechtsboven op de <strong className="text-white/80">3 puntjes</strong></li>
                        <li>Kies <strong className={`${isK3 ? 'text-pink-400' : 'text-purple-400'} font-bold`}>Toevoegen aan startscherm</strong></li>
                      </ol>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Action Button */}
        <div className="p-6 border-t border-white/5 shrink-0">
          <button 
            onClick={onClose}
            className={`w-full h-14 bg-white hover:${isK3 ? 'bg-pink-500' : 'bg-purple-500'} hover:text-white text-black rounded-2xl font-black text-sm uppercase italic tracking-wider transition-all shadow-xl active:scale-95 cursor-pointer`}
          >
            LET'S PLAY!
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
