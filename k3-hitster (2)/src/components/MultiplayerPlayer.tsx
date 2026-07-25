import { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  User, 
  Users, 
  Sparkles, 
  Music, 
  Volume2, 
  Loader2,
  Calendar,
  Disc,
  ArrowRight,
  Lock
} from 'lucide-react';

interface MultiplayerPlayerProps {
  initialRoomCode?: string;
  onJoin: (roomCode: string, name: string) => Promise<{ playerId: string; name: string; roomCode: string } | null>;
  onSubmitGuess: (year: number, artist: string, title: string) => void;
  onUnlockAdmin: () => void;
  roomState: any;
  playerId: string | null;
  playerName: string | null;
  theme: 'k3' | 'algemeen';
  onLeave: () => void;
}

export default function MultiplayerPlayer({
  initialRoomCode = '',
  onJoin,
  onSubmitGuess,
  onUnlockAdmin,
  roomState,
  playerId,
  playerName,
  theme,
  onLeave
}: MultiplayerPlayerProps) {
  // Join form states
  const [inputCode, setInputCode] = useState(initialRoomCode.toUpperCase());
  const [inputName, setInputName] = useState('');
  const [isJoining, setIsJoining] = useState(false);
  const [joinError, setJoinError] = useState('');

  // Password for admin/host access
  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  // Guessing states
  const defaultYear = theme === 'k3' ? 2005 : 2000;
  const [guessYear, setGuessYear] = useState(defaultYear);
  const [guessArtist, setGuessArtist] = useState('');
  const [guessTitle, setGuessTitle] = useState('');
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const isK3 = theme === 'k3';
  const accentColor = isK3 ? 'text-pink-500' : 'text-purple-400';
  const borderGlow = isK3 ? 'border-pink-500/20 shadow-[0_0_20px_rgba(236,72,153,0.1)]' : 'border-purple-500/20 shadow-[0_0_20px_rgba(168,85,247,0.1)]';
  const activeBg = isK3 ? 'bg-pink-500 hover:bg-pink-600' : 'bg-purple-500 hover:bg-purple-600';
  const secondaryBg = isK3 ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' : 'bg-purple-500/10 text-purple-400 border-purple-500/20';

  // Range of years for sliders
  const minYear = isK3 ? 1998 : 1960;
  const maxYear = 2026;
  const quickYears = isK3 
    ? [1999, 2002, 2005, 2008, 2011, 2014, 2017, 2020, 2023, 2026]
    : [1970, 1980, 1990, 2000, 2010, 2015, 2020, 2022, 2024, 2026];

  const hasOptions = roomState?.song?.yearOptions && roomState.song.yearOptions.length > 0;
  const currentMinYear = hasOptions ? roomState.song.yearOptions[0] : minYear;
  const currentMaxYear = hasOptions ? roomState.song.yearOptions[roomState.song.yearOptions.length - 1] : maxYear;
  const currentQuickYears = hasOptions ? roomState.song.yearOptions : quickYears;

  // Track previous song index and status using refs to prevent polling state resets while typing/sliding
  const lastSongIndexRef = useRef<number | null>(null);
  const lastStatusRef = useRef<string | null>(null);

  useEffect(() => {
    const songIdx = roomState?.currentSongIndex;
    const status = roomState?.status;

    if (status === 'playing') {
      // Only reset guessing form when moving to a new song or entering playing status
      if (lastSongIndexRef.current !== songIdx || lastStatusRef.current !== 'playing') {
        setHasSubmitted(false);
        setGuessArtist('');
        setGuessTitle('');
        if (hasOptions) {
          const opts = roomState.song.yearOptions;
          setGuessYear(opts[Math.floor(opts.length / 2)]);
        } else {
          setGuessYear(isK3 ? 2005 : 2000);
        }
      }
    }

    lastSongIndexRef.current = songIdx ?? null;
    lastStatusRef.current = status ?? null;
  }, [roomState?.currentSongIndex, roomState?.status]);

  const handleJoinSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) {
      setJoinError('Kamer code is verplicht');
      return;
    }
    if (!inputName.trim()) {
      setJoinError('Naam is verplicht');
      return;
    }

    setIsJoining(true);
    setJoinError('');

    try {
      const res = await onJoin(inputCode.toUpperCase().trim(), inputName.trim());
      if (!res) {
        setJoinError('Kamer niet gevonden. Controleer de code.');
      }
    } catch (err) {
      setJoinError('Er is een fout opgetreden bij het verbinden.');
    } finally {
      setIsJoining(false);
    }
  };

  const handleGuessSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitGuess(guessYear, guessArtist, guessTitle);
    setHasSubmitted(true);
  };

  // Render Join screen
  if (!playerId || !roomState) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md mx-auto glass rounded-[2.5rem] border-white/5 p-6 md:p-8 flex flex-col gap-6 relative overflow-hidden"
      >
        <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-10 pointer-events-none bg-gradient-to-br from-pink-500 to-purple-500`} />

        <div className="text-center space-y-1.5">
          <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">Multiplayer Spel</span>
          <h2 className="text-3xl font-black italic uppercase text-white tracking-tight">MEEDOEN MET HITSTER</h2>
          <p className="text-xs text-white/50">Voer de code van het hoofdscherm en je naam in om mee te doen.</p>
        </div>

        <form onSubmit={handleJoinSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-white/60 uppercase tracking-wider block">Kamer Code</label>
            <input
              type="text"
              maxLength={4}
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value.toUpperCase())}
              placeholder="E.G. ABCD"
              className="w-full bg-white/5 hover:bg-white/10 focus:bg-white/10 border border-white/10 rounded-2xl h-14 px-4 text-center font-mono font-black text-xl text-white placeholder-white/20 uppercase tracking-widest transition-all outline-none focus:border-pink-500/50"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-white/60 uppercase tracking-wider block">Je Naam</label>
            <input
              type="text"
              maxLength={15}
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              placeholder="Je spelersnaam..."
              className="w-full bg-white/5 hover:bg-white/10 focus:bg-white/10 border border-white/10 rounded-2xl h-14 px-4 text-center font-bold text-base text-white placeholder-white/20 transition-all outline-none focus:border-pink-500/50"
            />
          </div>

          {joinError && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs font-bold text-red-400 text-center"
            >
              {joinError}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={isJoining}
            className={`w-full h-14 ${activeBg} text-white font-black text-base uppercase italic tracking-wider rounded-2xl shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-all duration-300 disabled:opacity-50`}
          >
            {isJoining ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>DEELNEMEN</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </form>

        {!showPasswordPrompt ? (
          <button
            type="button"
            onClick={() => {
              setShowPasswordPrompt(true);
              setPasswordError('');
              setPasswordInput('');
            }}
            className="text-center text-white/30 hover:text-white/60 text-[10px] font-black uppercase tracking-widest transition-colors pt-3 flex items-center justify-center gap-1.5 self-center"
          >
            <Lock className="w-3 h-3" />
            <span>Spel Hosten (Beheerder)</span>
          </button>
        ) : (
          <div className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-3 mt-2 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-white/40 flex items-center gap-1.5">
                <Lock className={`w-3.5 h-3.5 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} /> Beheerderspaneel
              </span>
              <button
                type="button"
                onClick={() => setShowPasswordPrompt(false)}
                className="text-[10px] font-black text-white/30 hover:text-white/60 uppercase tracking-wider"
              >
                Annuleren
              </button>
            </div>
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (passwordInput.toLowerCase().trim() === 'hitster') {
                  setShowPasswordPrompt(false);
                  setPasswordInput('');
                  setPasswordError('');
                  onUnlockAdmin();
                } else {
                  setPasswordError('Onjuist wachtwoord!');
                }
              }}
              className="flex gap-2"
            >
              <input
                type="password"
                placeholder="Beheerder wachtwoord..."
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setPasswordError('');
                }}
                className="flex-grow bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-pink-500/50"
              />
              <button
                type="submit"
                className="bg-white text-black text-xs font-black px-4 py-2.5 rounded-xl active:scale-95 transition-transform uppercase tracking-wider cursor-pointer"
              >
                OK
              </button>
            </form>
            {passwordError && (
              <p className="text-[10px] font-bold text-red-400">{passwordError}</p>
            )}
          </div>
        )}
      </motion.div>
    );
  }

  // Find player details in room state
  const player = roomState.players?.find((p: any) => p.id === playerId);
  const playersList = roomState.players || [];
  const hasGuessedIds = roomState.hasGuessed || [];
  const hasPlayerGuessed = hasGuessedIds.includes(playerId);

  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-3 sm:gap-5 items-center px-2 sm:px-4 py-1 sm:py-2">
      {/* Header Info Banner */}
      <div className="w-full flex items-center justify-between glass px-3.5 sm:px-5 py-2.5 sm:py-3.5 rounded-2xl sm:rounded-3xl border-white/5">
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          <div className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${isK3 ? 'bg-pink-500/20 text-pink-400' : 'bg-purple-500/20 text-purple-400'} flex items-center justify-center shrink-0`}>
            <User className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </div>
          <div className="min-w-0">
            <span className="font-bold text-xs sm:text-sm text-white block truncate">{playerName}</span>
            <span className="text-[8px] sm:text-[9px] uppercase font-mono tracking-widest text-white/40">KAMER {roomState.code}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div className="flex items-center gap-1">
            <Trophy className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} />
            <span className="font-mono font-black text-xs sm:text-sm text-white">{player?.score || 0} pt</span>
          </div>
          <button
            onClick={onLeave}
            className="p-1 rounded-lg hover:bg-red-500/10 text-white/40 hover:text-red-400 transition-colors"
            title="Spel verlaten"
          >
            <XCircle className="w-4 h-4" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {/* LOBBY STATE */}
        {roomState.status === 'lobby' && (
          <motion.div
            key="lobby"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="w-full glass rounded-[2rem] sm:rounded-[2.5rem] border-white/5 p-4 sm:p-6 flex flex-col items-center text-center gap-4 sm:gap-6"
          >
            <div className="space-y-3 flex flex-col items-center">
              <div className={`p-3 sm:p-4 rounded-2xl sm:rounded-3xl ${isK3 ? 'bg-pink-500/10 text-pink-500' : 'bg-purple-500/10 text-purple-500'} animate-pulse`}>
                <Sparkles className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg sm:text-xl font-black italic uppercase text-white tracking-tight">INGEPLUGD IN DE LOBBY</h3>
                <p className="text-xs text-white/50 max-w-xs leading-relaxed">
                  Wachten tot de host de ronde start. Bereid je voor om de jaren, artiesten en titels te raden!
                </p>
              </div>
            </div>

            {/* Other players list */}
            <div className="w-full bg-white/5 border border-white/5 p-3 sm:p-4 rounded-2xl space-y-2 sm:space-y-3">
              <span className="text-[10px] uppercase font-black tracking-widest text-white/40 block text-left">Spelers aanwezig ({playersList.length})</span>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto custom-scrollbar">
                {playersList.map((p: any) => (
                  <div
                    key={p.id}
                    className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                      p.id === playerId
                        ? isK3 ? 'bg-pink-500/20 border-pink-500/40 text-pink-400' : 'bg-purple-500/20 border-purple-500/40 text-purple-400'
                        : 'bg-white/5 border-white/10 text-white/70'
                    }`}
                  >
                    {p.name}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* PLAYING GUESSING STATE */}
        {roomState.status === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="w-full space-y-3 sm:space-y-4"
          >
            {!(hasSubmitted || hasPlayerGuessed) ? (
              <form onSubmit={handleGuessSubmit} className="glass rounded-[2rem] sm:rounded-[2.2rem] border-white/5 p-4 sm:p-6 space-y-4 sm:space-y-5 max-h-[78vh] overflow-y-auto custom-scrollbar">
                {/* Year Select Area */}
                <div className="text-center space-y-2 sm:space-y-3">
                  <span className="text-white/40 text-[9px] uppercase tracking-widest font-black block">STAP 1: RADEN RELEASE JAAR</span>
                  <div className="text-5xl sm:text-7xl font-black italic tracking-tighter text-white tabular-nums leading-none neon-glow-pink">
                    {guessYear}
                  </div>
                  
                  {/* Slider */}
                  <input
                    type="range"
                    min={currentMinYear}
                    max={currentMaxYear}
                    step={1}
                    value={guessYear}
                    onChange={(e) => setGuessYear(parseInt(e.target.value))}
                    className={`w-full h-2.5 bg-white/5 rounded-full appearance-none cursor-pointer border border-white/5 outline-none`}
                    style={{
                      accentColor: isK3 ? '#ec4893' : '#a855f7'
                    }}
                  />

                  {/* Quick Years buttons */}
                  <div className={`grid ${hasOptions ? 'grid-cols-6' : 'grid-cols-5'} gap-1 pt-1`}>
                    {currentQuickYears.map(y => (
                      <button
                        key={y}
                        type="button"
                        onClick={() => setGuessYear(y)}
                        className={`py-1 rounded-lg font-mono text-[10px] sm:text-xs font-bold transition-all ${
                          guessYear === y
                            ? isK3 ? 'bg-pink-500 text-white shadow-md' : 'bg-purple-500 text-white shadow-md'
                            : 'bg-white/5 text-white/40 hover:bg-white/10'
                        }`}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Artist & Title Text Inputs (Bonuses) */}
                <div className="border-t border-white/5 pt-3 sm:pt-4 space-y-3">
                  <span className="text-white/40 text-[9px] uppercase tracking-widest font-black block text-center">STAP 2: BONUSPUNTEN (OPTIONEEL)</span>
                  
                  {/* Artist */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-white/50 uppercase tracking-widest block">Wie is de artiest?</label>
                    <input
                      type="text"
                      maxLength={30}
                      value={guessArtist}
                      onChange={(e) => setGuessArtist(e.target.value)}
                      placeholder="Artiest naam..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl h-10 sm:h-11 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-white outline-none focus:border-pink-500/50"
                    />
                  </div>

                  {/* Title */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-white/50 uppercase tracking-widest block">Wat is de songtitel?</label>
                    <input
                      type="text"
                      maxLength={40}
                      value={guessTitle}
                      onChange={(e) => setGuessTitle(e.target.value)}
                      placeholder="Liedje titel..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl h-10 sm:h-11 px-3 sm:px-4 text-xs sm:text-sm font-semibold text-white outline-none focus:border-pink-500/50"
                    />
                  </div>
                </div>

                {/* Submit Guess */}
                <button
                  type="submit"
                  className={`w-full h-12 sm:h-14 ${activeBg} text-white font-black text-sm sm:text-base uppercase italic tracking-wider rounded-2xl shadow-xl hover:shadow-indigo-500/20 transition-all duration-300 active:scale-95`}
                >
                  GOK VERSTUREN
                </button>
              </form>
            ) : (
              <div className="glass rounded-[2rem] sm:rounded-[2.2rem] border-white/5 p-4 sm:p-6 flex flex-col items-center text-center gap-4 sm:gap-6">
                <div className="space-y-2 sm:space-y-3 flex flex-col items-center">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-500/10 text-green-400 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-lg sm:text-xl font-black italic uppercase text-white tracking-tight">GOK INGEDIEND</h3>
                    <p className="text-xs text-white/50 max-w-xs">
                      Wachten tot alle andere spelers hebben geraden...
                    </p>
                  </div>
                </div>

                {/* Scoreboard progress overview */}
                <div className="w-full bg-white/5 border border-white/5 p-4 rounded-2xl space-y-3">
                  <span className="text-[10px] uppercase font-black tracking-widest text-white/40 block text-left">Spelers voortgang</span>
                  <div className="grid grid-cols-2 gap-2 text-left">
                    {playersList.map((p: any) => {
                      const guessed = hasGuessedIds.includes(p.id);
                      return (
                        <div key={p.id} className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${guessed ? 'bg-green-500' : 'bg-white/20 animate-pulse'}`} />
                          <span className={`text-xs font-bold ${guessed ? 'text-white/80' : 'text-white/40'}`}>{p.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* REVEALED FEEDBACK STATE */}
        {roomState.status === 'revealed' && (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="w-full space-y-4"
          >
            {/* Answer Display */}
            <div className="glass rounded-[2rem] border-white/5 p-5 flex items-center gap-4 relative overflow-hidden">
              <div className="w-16 h-16 rounded-xl overflow-hidden shadow border border-white/10 flex-shrink-0 relative">
                {roomState.song?.artworkUrl ? (
                  <img src={roomState.song.artworkUrl} className="w-full h-full object-cover" alt="" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white/5 text-white/20 font-black text-xs">CD</div>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <span className={`text-[9px] font-black uppercase tracking-widest ${accentColor}`}>ANTWOORD</span>
                <h3 className="font-black italic uppercase text-white truncate text-base leading-none mb-1">
                  {roomState.song?.year} • {roomState.song?.title}
                </h3>
                <p className="text-xs text-white/40 truncate font-semibold">{roomState.song?.artist}</p>
              </div>
            </div>

            {/* Personal results review */}
            <div className="glass rounded-[2rem] border-white/5 p-6 flex flex-col gap-5 text-center items-center">
              {player?.lastGuess ? (
                <>
                  <div className="space-y-1">
                    <span className="text-white/40 text-[9px] uppercase tracking-widest font-black block">JOUW PRESTATIE</span>
                    <h3 className={`text-2xl font-black italic uppercase leading-none ${
                      player.lastGuess.yearDiff === 0 ? 'text-green-400' : 'text-white'
                    }`}>
                      {player.lastGuess.yearDiff === 0 
                        ? 'PERFECT GERADEN!' 
                        : player.lastGuess.yearDiff <= 2 
                          ? 'MENSELIJK DICHTBIJ!' 
                          : 'STUKSKE ERNAAST!'}
                    </h3>
                  </div>

                  {/* Stat columns */}
                  <div className="grid grid-cols-3 gap-2 w-full pt-1">
                    {/* Year Guess */}
                    <div className="bg-white/5 border border-white/5 rounded-2xl p-3 flex flex-col items-center">
                      <Calendar className="w-4 h-4 text-white/40 mb-1" />
                      <span className="text-[9px] font-black uppercase tracking-wider text-white/30">Jaartal</span>
                      <strong className="text-white text-sm mt-0.5">{player.lastGuess.year}</strong>
                      <span className="text-[9px] text-white/40 mt-1 font-mono">diff: {player.lastGuess.yearDiff}j</span>
                    </div>

                    {/* Artist Bonus */}
                    <div className={`border rounded-2xl p-3 flex flex-col items-center justify-between ${
                      player.lastGuess.isArtistCorrect 
                        ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                        : 'bg-white/5 border-white/5 text-white/30'
                    }`}>
                      <Music className="w-4 h-4 mb-1" />
                      <span className="text-[9px] font-black uppercase tracking-wider text-white/30">Artiest</span>
                      <strong className="text-xs mt-0.5 truncate max-w-full font-bold">
                        {player.lastGuess.isArtistCorrect ? 'GOED' : 'FUTIEL'}
                      </strong>
                      <span className="text-[9px] mt-1 font-mono">{player.lastGuess.isArtistCorrect ? '+25 pt' : '+0 pt'}</span>
                    </div>

                    {/* Title Bonus */}
                    <div className={`border rounded-2xl p-3 flex flex-col items-center justify-between ${
                      player.lastGuess.isTitleCorrect 
                        ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                        : 'bg-white/5 border-white/5 text-white/30'
                    }`}>
                      <Disc className="w-4 h-4 mb-1" />
                      <span className="text-[9px] font-black uppercase tracking-wider text-white/30">Titel</span>
                      <strong className="text-xs mt-0.5 truncate max-w-full font-bold">
                        {player.lastGuess.isTitleCorrect ? 'GOED' : 'FUTIEL'}
                      </strong>
                      <span className="text-[9px] mt-1 font-mono">{player.lastGuess.isTitleCorrect ? '+25 pt' : '+0 pt'}</span>
                    </div>
                  </div>

                  {/* Points earned */}
                  <div className="w-full border-t border-white/5 pt-4 flex items-center justify-between px-2">
                    <div className="text-left">
                      <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider font-bold">Punten deze ronde:</span>
                      <div className="text-xl font-black text-green-400 font-sans mt-0.5">+{player.lastPoints} pt</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider font-bold">Nieuwe score:</span>
                      <div className="text-xl font-black text-white font-sans mt-0.5">{player.score} pt</div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="py-6 text-white/40 text-sm font-semibold uppercase tracking-wider">
                  Je deed deze ronde niet mee.
                </div>
              )}
            </div>

            {/* Leaderboard / Klassement */}
            <div className="glass rounded-[2rem] border-white/5 p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-white/5 pb-2.5">
                <Trophy className={`w-5 h-5 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} />
                <span className="text-xs font-black uppercase tracking-wider text-white">KLASSEMENT</span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {[...playersList].sort((a: any, b: any) => b.score - a.score).map((p: any, idx: number) => {
                  const isCurrent = p.id === playerId;
                  return (
                    <div 
                      key={p.id} 
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl transition-all ${
                        isCurrent 
                          ? isK3 ? 'bg-pink-500/10 border border-pink-500/20 text-pink-400 font-bold' : 'bg-purple-500/10 border border-purple-500/20 text-purple-400 font-bold'
                          : 'bg-white/5 border border-transparent text-white/70'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-black text-white/30 w-4">
                          #{idx + 1}
                        </span>
                        <span className="text-xs font-bold">{p.name} {isCurrent && '(Jij)'}</span>
                      </div>
                      <span className="font-mono text-xs font-black text-white">{p.score} pt</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Waiting loader footer */}
            <div className="glass-dark border-white/5 p-4 rounded-2xl flex items-center justify-center gap-3 text-xs font-bold text-white/40 uppercase tracking-widest">
              <Loader2 className="w-4 h-4 animate-spin text-pink-500" />
              <span>Wachten op de host...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
