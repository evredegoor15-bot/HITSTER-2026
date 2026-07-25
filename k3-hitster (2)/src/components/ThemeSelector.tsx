import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Music, 
  Sparkles, 
  Tv, 
  Smartphone, 
  Calendar, 
  ListOrdered, 
  Users, 
  UserPlus, 
  Star,
  Disc
} from 'lucide-react';

interface ThemeSelectorProps {
  onSelectSingleplayer: (theme: 'k3' | 'algemeen', mode: 'classic' | 'timeline') => void;
  onSelectHost: (theme: 'k3' | 'algemeen', mode: 'classic' | 'timeline') => void;
  onSelectJoin: (prefilledCode?: string) => void;
  highscore: number;
}

export default function ThemeSelector({ 
  onSelectSingleplayer, 
  onSelectHost, 
  onSelectJoin,
  highscore 
}: ThemeSelectorProps) {
  const [selectedTheme, setSelectedTheme] = useState<'k3' | 'algemeen'>('k3');

  const isK3 = selectedTheme === 'k3';
  const accentColor = isK3 ? 'text-pink-500 border-pink-500/20 bg-pink-500/10' : 'text-purple-500 border-purple-500/20 bg-purple-500/10';
  const activeBorder = isK3 ? 'border-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.3)]' : 'border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.3)]';
  const activeBg = isK3 ? 'bg-pink-500 text-white' : 'bg-purple-500 text-white';
  const neonText = isK3 ? 'neon-glow-pink' : 'neon-glow-purple';

  return (
    <div className="flex flex-col items-center gap-5 sm:gap-8 text-center max-w-4xl w-full px-3 sm:px-4 mx-auto py-2 sm:py-6">
      {/* App title */}
      <div className="space-y-1.5 sm:space-y-3">
        <motion.div
          animate={{ 
            rotateY: [0, 8, 0, -8, 0],
            rotateX: [0, -4, 0, 4, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <div className={`absolute inset-0 blur-3xl rounded-full ${isK3 ? 'bg-pink-500/20' : 'bg-purple-500/20'}`} />
          <h1 className="text-4xl sm:text-7xl md:text-8xl font-black italic tracking-tighter uppercase text-white leading-none">
            <span className={isK3 ? 'text-pink-500' : 'text-purple-400'}>HITSTER</span>
          </h1>
        </motion.div>
        <p className="text-white/50 font-bold tracking-[0.2em] uppercase text-[10px] sm:text-xs">
          {isK3 ? 'K3 EDITIE • DE ULTIEME TIJDLIJN ERVARING' : 'ALGEMENE EDITIE • TEST JE MUZIEKKENNIS'}
        </p>
      </div>

      {/* Theme Picker Tabs */}
      <div className="bg-white/5 border border-white/10 p-1.5 rounded-2xl flex w-full max-w-md shrink-0">
        <button
          onClick={() => setSelectedTheme('k3')}
          className={`flex-1 py-3 text-xs sm:text-sm font-black uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
            isK3 
              ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/20' 
              : 'text-white/50 hover:text-white/80 hover:bg-white/5'
          }`}
        >
          <Music className="w-4 h-4" />
          K3 Hits
        </button>
        <button
          onClick={() => setSelectedTheme('algemeen')}
          className={`flex-1 py-3 text-xs sm:text-sm font-black uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
            !isK3 
              ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/20' 
              : 'text-white/50 hover:text-white/80 hover:bg-white/5'
          }`}
        >
          <Disc className="w-4 h-4" />
          Algemene Muziek
        </button>
      </div>

      {/* Main Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full">
        {/* Box 1: Singleplayer Panel */}
        <div className="glass rounded-[2rem] border-white/5 p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 text-left relative overflow-hidden group">
          <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-10 pointer-events-none ${isK3 ? 'bg-pink-500' : 'bg-purple-500'}`} />
          
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${accentColor}`}>
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-black uppercase tracking-tight text-white text-base sm:text-lg">Alleen Spelen</h3>
              <p className="text-white/40 text-xs">Oefen je kennis in je eentje</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-1 sm:mt-2">
            <button
              onClick={() => onSelectSingleplayer(selectedTheme, 'classic')}
              className="glass hover:bg-white/10 p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 group transition-all duration-300 active:scale-95"
            >
              <Calendar className={`w-5 h-5 sm:w-6 sm:h-6 ${isK3 ? 'text-pink-400' : 'text-purple-400'}`} />
              <span className="font-bold text-xs uppercase tracking-wider">Klassiek</span>
              <span className="text-[9px] text-white/40 leading-none">Raad het jaartal</span>
            </button>

            <button
              onClick={() => onSelectSingleplayer(selectedTheme, 'timeline')}
              className="glass hover:bg-white/10 p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 group transition-all duration-300 active:scale-95"
            >
              <ListOrdered className={`w-5 h-5 sm:w-6 sm:h-6 ${isK3 ? 'text-pink-400' : 'text-purple-400'}`} />
              <span className="font-bold text-xs uppercase tracking-wider">Tijdlijn</span>
              <span className="text-[9px] text-white/40 leading-none">Op volgorde</span>
            </button>
          </div>
        </div>

        {/* Box 2: Multiplayer Panel */}
        <div className="glass rounded-[2rem] border-white/5 p-4 sm:p-6 flex flex-col gap-3 sm:gap-4 text-left relative overflow-hidden group">
          <div className={`absolute top-0 right-0 w-32 h-32 blur-3xl rounded-full opacity-10 pointer-events-none ${isK3 ? 'bg-pink-500' : 'bg-purple-500'}`} />

          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl ${accentColor}`}>
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-black uppercase tracking-tight text-white text-base sm:text-lg">Samen Spelen (Multiplayer)</h3>
              <p className="text-white/40 text-xs">Speel samen op de telefoon!</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 mt-1 sm:mt-2">
            {/* Host Game Button */}
            <button
              onClick={() => onSelectHost(selectedTheme, 'classic')}
              className="glass hover:bg-white/10 p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 group transition-all duration-300 active:scale-95 border-r border-b"
            >
              <Tv className={`w-5 h-5 sm:w-6 sm:h-6 ${isK3 ? 'text-pink-400' : 'text-purple-400'}`} />
              <span className="font-bold text-xs uppercase tracking-wider">Host Spel</span>
              <span className="text-[9px] text-white/40 leading-none">Start hoofdscherm</span>
            </button>

            {/* Join Game Button */}
            <button
              onClick={() => onSelectJoin()}
              className="glass hover:bg-white/10 p-3 sm:p-4 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 sm:gap-2 group transition-all duration-300 active:scale-95"
            >
              <UserPlus className={`w-5 h-5 sm:w-6 sm:h-6 ${isK3 ? 'text-pink-400' : 'text-purple-400'}`} />
              <span className="font-bold text-xs uppercase tracking-wider">Deelnemen</span>
              <span className="text-[9px] text-white/40 leading-none">Speel op je telefoon</span>
            </button>
          </div>
        </div>
      </div>

      {highscore > 0 && (
        <div className="flex items-center gap-2.5 glass px-5 py-2 rounded-full text-xs font-bold border-white/5">
          <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          <span className="text-white/40 uppercase tracking-wider text-[10px]">Lokaal Record:</span>
          <span className={`font-mono font-bold ${isK3 ? 'text-pink-500' : 'text-purple-400'}`}>{highscore}</span>
        </div>
      )}
    </div>
  );
}
