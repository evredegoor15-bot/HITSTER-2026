import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Trophy, 
  Users, 
  ArrowRight, 
  Volume2, 
  Copy, 
  Check, 
  LogOut, 
  Music, 
  Calendar,
  Sparkles,
  Award
} from 'lucide-react';

interface MultiplayerHostProps {
  roomCode: string;
  hostId: string;
  roomState: any;
  theme: 'k3' | 'algemeen';
  onStartRound: () => void;
  onReveal: () => void;
  onRestart: () => void;
  onLeave: () => void;
}

export default function MultiplayerHost({
  roomCode,
  hostId,
  roomState,
  theme,
  onStartRound,
  onReveal,
  onRestart,
  onLeave
}: MultiplayerHostProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const isK3 = theme === 'k3';
  const accentColor = isK3 ? 'text-pink-500' : 'text-purple-400';
  const borderGlow = isK3 ? 'border-pink-500/20 shadow-[0_0_30px_rgba(236,72,153,0.15)]' : 'border-purple-500/20 shadow-[0_0_30px_rgba(168,85,247,0.15)]';
  const activeBg = isK3 ? 'bg-pink-500 hover:bg-pink-600' : 'bg-purple-500 hover:bg-purple-600';
  const secondaryBg = isK3 ? 'bg-pink-500/10 text-pink-400 border-pink-500/20' : 'bg-purple-500/10 text-purple-400 border-purple-500/20';

  const joinUrl = `${window.location.origin}/?join=${roomCode}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(joinUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  // Autoplay and audio management
  useEffect(() => {
    if (roomState.status === 'playing' && roomState.song?.previewUrl) {
      setIsPlaying(false);
      const timer = setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.load();
          audioRef.current.play()
            .then(() => setIsPlaying(true))
            .catch(e => console.log('Playback blocked or failed:', e));
        }
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setIsPlaying(false);
    }
  }, [roomState.currentSongIndex, roomState.status, roomState.song?.previewUrl]);

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  // Determine who has guessed
  const playersList = roomState.players || [];
  const hasGuessedIds = roomState.hasGuessed || [];
  const guessedCount = playersList.filter((p: any) => hasGuessedIds.includes(p.id)).length;
  const totalPlayers = playersList.length;

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col gap-6 items-center px-4 py-2">
      {/* Invisible audio element */}
      {roomState.song?.previewUrl && (
        <audio
          ref={audioRef}
          src={roomState.song.previewUrl}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        />
      )}

      {/* Top Navbar Area */}
      <div className="w-full flex items-center justify-between glass px-6 py-4 rounded-3xl border-white/5 shadow-lg">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${isK3 ? 'bg-pink-500' : 'bg-purple-500'} text-white shadow-lg`}>
            <Music className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-black uppercase italic text-sm tracking-widest text-white">
              HITSTER HOST
            </h2>
            <p className="text-[10px] uppercase font-mono tracking-wider text-white/40">
              Ronde {roomState.currentSongIndex + 1} • {roomState.mode === 'classic' ? 'Klassiek' : 'Tijdlijn'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="glass px-5 py-2.5 rounded-2xl border-white/10 flex items-center gap-3 shadow-lg">
            <span className="text-white/40 uppercase tracking-widest text-[10px] font-black">KAMERCODE:</span>
            <span className={`font-mono text-xl sm:text-2xl tracking-[0.15em] font-black ${accentColor}`}>{roomCode}</span>
          </div>
          <button
            onClick={onLeave}
            className="p-3 rounded-xl bg-white/5 hover:bg-red-500/10 border border-white/5 hover:border-red-500/20 text-white/50 hover:text-red-400 transition-all duration-300 active:scale-95"
            title="Verlaat spel"
          >
            <LogOut className="w-5 h-5" />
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
            className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch"
          >
            {/* Join Info, Giant Code, and QR Code (Left Column) */}
            <div className="md:col-span-5 glass rounded-[2rem] border-white/5 p-6 flex flex-col items-center text-center justify-between gap-5 relative overflow-hidden">
              <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-10 pointer-events-none ${isK3 ? 'bg-pink-500' : 'bg-purple-500'}`} />
              
              <div className="space-y-1 w-full">
                <span className="text-white/40 text-[10px] font-black uppercase tracking-[0.3em]">Meedoen op je telefoon</span>
                <h3 className="text-xl font-black italic uppercase text-white tracking-tight">SLUIT JE AAN</h3>
              </div>

              {/* Giant Room Code Banner */}
              <div className="w-full bg-white/5 border border-white/10 p-5 rounded-3xl flex flex-col items-center justify-center gap-1 shadow-2xl relative overflow-hidden">
                <div className={`absolute inset-0 opacity-15 blur-xl ${isK3 ? 'bg-pink-500' : 'bg-purple-500'}`} />
                <span className="text-white/50 text-[10px] font-black uppercase tracking-[0.25em] z-10">
                  KAMERCODE
                </span>
                <div className={`text-6xl sm:text-7xl font-black font-mono tracking-[0.2em] ${accentColor} drop-shadow-[0_0_30px_rgba(236,72,153,0.4)] select-all py-1 z-10`}>
                  {roomCode}
                </div>
              </div>

              {/* QR Code */}
              <div className="bg-[#0b0e1e] p-3.5 rounded-3xl border border-white/5 flex flex-col items-center justify-center shadow-inner gap-2 w-full">
                <div className="w-36 h-36 flex items-center justify-center bg-white rounded-2xl overflow-hidden p-1.5 shadow-xl relative">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&color=${isK3 ? 'ec4899' : 'a855f7'}&data=${encodeURIComponent(joinUrl)}`} 
                    alt="Hitster QR Code" 
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${accentColor}`}>Of scan de QR-code</span>
              </div>

              {/* Copy Link Button */}
              <button
                onClick={handleCopyLink}
                className="w-full py-3.5 px-4 glass rounded-2xl flex items-center justify-between border-white/10 hover:bg-white/10 transition-all font-mono text-xs text-white"
              >
                <span className="truncate pr-4 select-all text-white/50">{joinUrl}</span>
                <span className={`flex-shrink-0 flex items-center gap-1.5 font-bold uppercase text-[10px] tracking-wider leading-none ${accentColor}`}>
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-green-400" />
                      <span className="text-green-400">Gekopieerd</span>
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

            {/* Players List (Right Column) */}
            <div className="md:col-span-7 glass rounded-[2rem] border-white/5 p-6 flex flex-col gap-5 justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="text-lg font-black italic uppercase text-white flex items-center gap-2">
                    <Users className={`w-5 h-5 ${accentColor}`} />
                    Lobby Spelers ({totalPlayers})
                  </h3>
                  <span className="text-[10px] text-white/40 uppercase font-mono tracking-wider font-bold">
                    Wachten op start...
                  </span>
                </div>

                {totalPlayers === 0 ? (
                  <div className="h-48 flex flex-col items-center justify-center text-center text-white/30 gap-2">
                    <Users className="w-10 h-10 stroke-[1.5] animate-pulse" />
                    <p className="text-xs font-semibold uppercase tracking-wider">Er is nog niemand verbonden</p>
                    <p className="text-[10px] text-white/20">Scan de QR code links om mee te spelen!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1 custom-scrollbar">
                    <AnimatePresence>
                      {playersList.map((player: any, idx: number) => (
                        <motion.div
                          key={player.id}
                          initial={{ opacity: 0, scale: 0.9, y: 10 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, y: -10 }}
                          transition={{ delay: idx * 0.05 }}
                          className="glass-dark border-white/5 py-3.5 px-4 rounded-2xl flex items-center gap-3"
                        >
                          <div className={`w-2.5 h-2.5 rounded-full ${isK3 ? 'bg-pink-500' : 'bg-purple-500'} animate-pulse`} />
                          <span className="font-bold text-sm text-white truncate">{player.name}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Start Button */}
              <button
                onClick={onStartRound}
                disabled={totalPlayers === 0}
                className={`w-full h-14 ${activeBg} text-white disabled:bg-white/5 disabled:text-white/20 disabled:cursor-not-allowed rounded-2xl font-black text-base uppercase italic tracking-wider transition-all duration-300 shadow-xl flex items-center justify-center gap-2 active:scale-95`}
              >
                <span>SPEL STARTEN</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* PLAYING STATE */}
        {roomState.status === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="w-full flex flex-col md:flex-row gap-6 items-center"
          >
            {/* Giant Host Controller (Left Panel) */}
            <div className={`glass-dark rounded-[2.5rem] p-8 border ${borderGlow} flex flex-col items-center justify-between w-full max-w-sm aspect-[4/5] relative overflow-hidden`}>
              <div className="absolute inset-0 opacity-5 blur-3xl scale-150 -z-10">
                <div className={`w-full h-full ${isK3 ? 'bg-pink-500' : 'bg-purple-500'}`} />
              </div>

              <div className="w-full flex justify-between items-start">
                <div className="bg-white/10 p-2 rounded-xl backdrop-blur-md">
                  <Volume2 className="w-4 h-4 text-white/50" />
                </div>
                <div className="text-[9px] font-black tracking-[0.4em] uppercase text-white/20">SPEELT NU AF...</div>
              </div>

              {/* Audio controller button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={togglePlayback}
                className={`w-36 h-36 rounded-[2.8rem] flex items-center justify-center transition-all relative overflow-hidden shadow-2xl ${
                  isPlaying 
                    ? 'bg-white text-black' 
                    : isK3 ? 'bg-pink-500 text-white' : 'bg-purple-500 text-white'
                }`}
              >
                {isPlaying ? (
                  <div className="absolute inset-0 flex items-center justify-center gap-1.5">
                    {[1, 2, 3, 4].map(i => (
                      <motion.div 
                        key={i}
                        animate={{ height: [12, 32, 12] }}
                        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                        className={`w-1.5 rounded-full ${isK3 ? 'bg-pink-500' : 'bg-purple-500'}`}
                      />
                    ))}
                  </div>
                ) : (
                  <Play className="w-16 h-16 fill-current ml-2" />
                )}
              </motion.button>

              <div className="w-full text-center space-y-3">
                <span className={`text-[10px] font-black tracking-[0.3em] uppercase ${accentColor}`}>
                  {isPlaying ? 'AUDIO IS ACTIEF' : 'GEPAUSEERD'}
                </span>
                <p className="text-white/40 text-[9px] uppercase font-bold tracking-[0.15em] px-4">
                  Spelers vullen hun gok in op hun eigen telefoon
                </p>
              </div>
            </div>

            {/* Guesses Board and Control (Right Panel) */}
            <div className="flex-1 w-full space-y-5">
              <div className="glass rounded-[2rem] border-white/5 p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <h3 className="text-base font-black italic uppercase text-white">
                    Gokken Ontvangen
                  </h3>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${secondaryBg}`}>
                    {guessedCount} / {totalPlayers}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1 custom-scrollbar">
                  {playersList.map((player: any) => {
                    const didGuess = hasGuessedIds.includes(player.id);
                    return (
                      <div
                        key={player.id}
                        className={`py-3.5 px-4 rounded-2xl flex items-center justify-between border transition-all ${
                          didGuess
                            ? 'bg-green-500/10 border-green-500/20 text-green-400'
                            : 'glass border-white/5 text-white/50'
                        }`}
                      >
                        <span className="font-bold text-sm truncate pr-2">{player.name}</span>
                        {didGuess ? (
                          <Check className="w-4 h-4 flex-shrink-0" />
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-white/20 animate-ping flex-shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reveal answer button */}
              <button
                onClick={onReveal}
                className={`w-full h-16 ${activeBg} text-white rounded-3xl font-black text-lg uppercase italic tracking-wider transition-all duration-300 shadow-xl hover:shadow-indigo-500/20 flex items-center justify-center gap-2 active:scale-95`}
              >
                <span>ONTHUL ANTWOORD</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* REVEALED SCOREBOARD STATE */}
        {roomState.status === 'revealed' && (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="w-full flex flex-col gap-6"
          >
            {/* Song Details Showcase */}
            <div className="glass rounded-[2rem] border-white/5 p-6 flex flex-col md:flex-row items-center gap-6 relative overflow-hidden">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden shadow-lg border border-white/10 flex-shrink-0 relative">
                {roomState.song?.artworkUrl ? (
                  <img src={roomState.song.artworkUrl} className="w-full h-full object-cover" alt="" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white/5 text-white/20 font-black">CD</div>
                )}
              </div>

              <div className="text-center md:text-left space-y-1.5 flex-1 min-w-0">
                <span className={`text-[9px] font-black uppercase tracking-[0.4em] ${accentColor}`}>UITGEBRACHT IN</span>
                <h2 className="text-4xl md:text-5xl font-black italic uppercase tracking-tighter text-white font-sans leading-none">
                  {roomState.song?.year}
                </h2>
                <h3 className="text-lg md:text-xl font-bold text-white truncate">{roomState.song?.title}</h3>
                <p className="text-sm text-white/50 truncate font-semibold">{roomState.song?.artist}</p>
              </div>

              {/* Mini Audio Preview Controls */}
              <button
                onClick={togglePlayback}
                className={`w-12 h-12 rounded-full flex items-center justify-center border border-white/10 backdrop-blur-md transition-all active:scale-90 ${
                  isPlaying ? 'bg-white text-black' : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
              </button>
            </div>

            {/* Scoreboard List */}
            <div className="glass rounded-[2rem] border-white/5 p-6 flex flex-col gap-4">
              <h3 className="text-base font-black italic uppercase text-white flex items-center gap-2 border-b border-white/5 pb-3">
                <Award className={`w-5 h-5 ${accentColor}`} />
                RANGSCHIKKING & SCORES
              </h3>

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
                {[...playersList]
                  .sort((a, b) => b.score - a.score)
                  .map((player: any, idx: number) => {
                    const guess = player.lastGuess;
                    return (
                      <div
                        key={player.id}
                        className="glass-dark border-white/5 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-white/5 transition-all"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {/* Rank Badge */}
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs font-mono border ${
                            idx === 0 
                              ? 'bg-yellow-500/20 border-yellow-500/40 text-yellow-400' 
                              : idx === 1 
                                ? 'bg-slate-300/20 border-slate-300/40 text-slate-300' 
                                : idx === 2 
                                  ? 'bg-amber-600/20 border-amber-600/40 text-amber-500' 
                                  : 'bg-white/5 border-white/10 text-white/50'
                          }`}>
                            {idx + 1}
                          </div>

                          <div className="min-w-0">
                            <span className="font-bold text-sm text-white block truncate">{player.name}</span>
                            {guess ? (
                              <div className="flex flex-wrap items-center gap-x-2.5 text-[10px] text-white/40 mt-0.5 font-mono">
                                <span>Gokte: <strong className="text-white/60">{guess.year}</strong> (diff: {guess.yearDiff}j)</span>
                                {guess.isArtistCorrect && <span className="text-green-400 font-bold">✓ Artiest</span>}
                                {guess.isTitleCorrect && <span className="text-green-400 font-bold">✓ Titel</span>}
                              </div>
                            ) : (
                              <span className="text-[10px] font-mono text-white/20">Geen gok ingediend</span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-3 shrink-0 sm:text-right">
                          <div className="text-xs font-semibold text-white/50 font-mono">
                            {player.lastPoints > 0 ? (
                              <span className="text-green-400 font-black font-sans text-xs bg-green-400/10 px-2 py-0.5 rounded-full mr-2">
                                +{player.lastPoints} pt
                              </span>
                            ) : (
                              <span className="text-white/30 mr-2">0 pt</span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 font-sans font-black text-base text-white tabular-nums">
                            <Trophy className={`w-4 h-4 ${isK3 ? 'text-pink-500' : 'text-purple-400'}`} />
                            {player.score}
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={onStartRound}
                className={`flex-grow h-16 ${activeBg} text-white rounded-3xl font-black text-lg uppercase italic tracking-wider transition-all duration-300 shadow-xl hover:shadow-indigo-500/20 flex items-center justify-center gap-2 active:scale-95`}
              >
                <span>VOLGENDE RONDE</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onRestart}
                className="px-6 h-16 glass text-white/80 hover:text-white hover:bg-white/10 rounded-3xl font-black text-xs uppercase tracking-wider transition-all duration-300 active:scale-95 flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                RESTART SCORES
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
