import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, 
  Navigation, 
  ArrowUp, 
  ArrowLeft, 
  ArrowRight, 
  Target, 
  Home, 
  School, 
  TreePine, 
  Library, 
  Utensils, 
  Film, 
  ShoppingBag, 
  Landmark,
  RefreshCw,
  Trophy,
  AlertCircle,
  ChevronRight
} from 'lucide-react';

// --- Types ---
interface Location {
  id: string;
  name: string;
  armenian: string;
  gender: 'el' | 'la';
  icon: React.ReactNode;
  x: number;
  y: number;
}

const LOCATIONS: Location[] = [
  { id: 'home', name: 'Casa', armenian: 'Տուն', gender: 'la', icon: <Home className="w-8 h-8" />, x: 0, y: 4 },
  { id: 'school', name: 'Escuela', armenian: 'Դպրոց', gender: 'la', icon: <School className="w-8 h-8" />, x: 2, y: 4 },
  { id: 'park', name: 'Parque', armenian: 'Այգի', gender: 'el', icon: <TreePine className="w-8 h-8" />, x: 4, y: 4 },
  { id: 'library', name: 'Biblioteca', armenian: 'Գրադարան', gender: 'la', icon: <Library className="w-8 h-8" />, x: 0, y: 2 },
  { id: 'restaurant', name: 'Restaurante', armenian: 'Ռեստորան', gender: 'el', icon: <Utensils className="w-8 h-8" />, x: 2, y: 2 },
  { id: 'cinema', name: 'Cine', armenian: 'Կինոթատրոն', gender: 'el', icon: <Film className="w-8 h-8" />, x: 4, y: 2 },
  { id: 'market', name: 'Mercado', armenian: 'Շուկա', gender: 'el', icon: <ShoppingBag className="w-8 h-8" />, x: 1, y: 0 },
  { id: 'museum', name: 'Museo', armenian: 'Թանգարան', gender: 'el', icon: <Landmark className="w-8 h-8" />, x: 3, y: 0 },
];

const DIRECTIONS = [
  { id: 'recto', label: 'Recto', armenian: 'Ուղիղ', icon: <ArrowUp /> },
  { id: 'izquierda', label: 'Izquierda', armenian: 'Ձախ', icon: <ArrowLeft /> },
  { id: 'derecha', label: 'Derecha', armenian: 'Աջ', icon: <ArrowRight /> },
  { id: 'centro', label: 'Centro', armenian: 'Կենտրոն', icon: <Target /> },
];

export default function CityDirectionGame() {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'ear_pull' | 'success' | 'finished'>('intro');
  const [currentPos, setCurrentPos] = useState({ x: 0, y: 4 }); // Start at Home
  const [targetLoc] = useState<Location>(LOCATIONS[7]); // Target is ALWAYS the Museum
  const [selectedGender, setSelectedGender] = useState<'el' | 'la' | null>(null);
  const [currentWord, setCurrentWord] = useState<Location>(LOCATIONS[0]);
  const [stepsTaken, setStepsTaken] = useState(0);

  const startNewGame = () => {
    setCurrentPos({ x: 0, y: 4 });
    setStepsTaken(0);
    setGameState('playing');
    pickNewWord();
  };

  const pickNewWord = () => {
    const randomWord = LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)];
    setCurrentWord(randomWord);
    setSelectedGender(null);
  };

  const handleMove = (directionId: string) => {
    if (gameState !== 'playing' || !selectedGender) return;

    const isGenderCorrect = selectedGender === currentWord.gender;
    
    let newX = currentPos.x;
    let newY = currentPos.y;

    if (isGenderCorrect) {
      // Logic for intended direction
      if (directionId === 'recto') newY = Math.max(0, newY - 1);
      else if (directionId === 'izquierda') newX = Math.max(0, newX - 1);
      else if (directionId === 'derecha') newX = Math.min(4, newX + 1);
      else if (directionId === 'centro') { newX = 2; newY = 2; }

      setCurrentPos({ x: newX, y: newY });
      setStepsTaken(s => s + 1);

      if (newX === targetLoc.x && newY === targetLoc.y) {
        setGameState('success');
      } else {
        pickNewWord();
      }
    } else {
      // WRONG GENDER: Move in a random WRONG direction
      const possibleDirs = ['recto', 'izquierda', 'derecha', 'centro'].filter(d => d !== directionId);
      const randomDir = possibleDirs[Math.floor(Math.random() * possibleDirs.length)];
      
      let wrongX = currentPos.x;
      let wrongY = currentPos.y;
      
      if (randomDir === 'recto') wrongY = Math.max(0, wrongY - 1);
      else if (randomDir === 'izquierda') wrongX = Math.max(0, wrongX - 1);
      else if (randomDir === 'derecha') wrongX = Math.min(4, wrongX + 1);
      else if (randomDir === 'centro') { wrongX = 2; wrongY = 2; }

      setCurrentPos({ x: wrongX, y: wrongY });
      setGameState('ear_pull');
      
      setTimeout(() => {
        setGameState('playing');
        pickNewWord();
      }, 2500);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans p-4 flex flex-col items-center justify-center overflow-hidden">
      <AnimatePresence mode="wait">
        {gameState === 'intro' && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center bg-white p-12 rounded-[3rem] shadow-2xl border-8 border-indigo-600 max-w-2xl"
          >
            <div className="bg-indigo-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8 border-4 border-indigo-300 shadow-lg">
              <Navigation className="w-12 h-12 text-indigo-600" />
            </div>
            <h1 className="text-5xl font-black italic uppercase tracking-tighter mb-4 text-indigo-900">
              Ճանապարհ դեպի Թանգարան
            </h1>
            <p className="text-xl text-slate-500 mb-12 font-medium">
              Օգնիր հասնել **Թանգարան** (Museo): <br />
              Ընտրիր ճիշտ հոդը (**El** կամ **La**) և ուղղությունը: <br />
              Սխալվելու դեպքում կգնաս այլ ճանապարհով և ականջներդ կքաշեն:
            </p>
            <button 
              onClick={startNewGame}
              className="px-16 py-6 bg-indigo-600 text-white rounded-full font-black text-2xl uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-2xl"
            >
              Սկսել Ճանապարհը
            </button>
          </motion.div>
        )}

        {(gameState === 'playing' || gameState === 'ear_pull' || gameState === 'success') && (
          <motion.div 
            key="game"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-6xl flex flex-col lg:flex-row gap-8 items-center justify-center"
          >
            {/* City Map */}
            <div className="bg-white p-6 rounded-[3rem] shadow-2xl border-8 border-slate-200 relative">
              <div className="grid grid-cols-5 grid-rows-5 gap-2 bg-slate-50 p-2 rounded-2xl">
                {Array.from({ length: 25 }).map((_, i) => {
                  const x = i % 5;
                  const y = Math.floor(i / 5);
                  const loc = LOCATIONS.find(l => l.x === x && l.y === y);
                  const isCurrent = currentPos.x === x && currentPos.y === y;
                  const isTarget = targetLoc.x === x && targetLoc.y === y;

                  return (
                    <div 
                      key={i}
                      className={`w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center relative transition-all ${loc ? 'bg-indigo-50 border-2 border-indigo-100' : 'bg-slate-100'}`}
                    >
                      {loc && (
                        <div className="text-indigo-300 opacity-50">
                          {loc.icon}
                        </div>
                      )}
                      {isTarget && !isCurrent && (
                        <div className="absolute inset-0 flex items-center justify-center animate-pulse">
                          <Landmark className="w-8 h-8 text-red-500 opacity-50" />
                        </div>
                      )}
                      {isCurrent && (
                        <motion.div 
                          layoutId="player"
                          className="z-10 bg-indigo-600 p-2 rounded-full shadow-lg border-2 border-white"
                        >
                          <Navigation className="w-6 h-6 text-white" />
                        </motion.div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              {/* Ear Pull Overlay */}
              <AnimatePresence>
                {gameState === 'ear_pull' && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-red-500/90 backdrop-blur-sm rounded-[2.5rem] z-50 flex flex-col items-center justify-center text-white text-center p-8"
                  >
                    <motion.div 
                      animate={{ rotate: [0, -20, 20, -20, 20, 0], scale: [1, 1.2, 1] }}
                      transition={{ duration: 0.5, repeat: 4 }}
                      className="text-9xl mb-6 drop-shadow-2xl"
                    >
                      👂🤏
                    </motion.div>
                    <h2 className="text-5xl font-black uppercase italic mb-4">ԱԿԱՆՋՆԵՐԴ ՔԱՇԵՑԻՆՔ:</h2>
                    <p className="text-2xl font-bold">Սխալ պատասխանեցիր և գնացիր այլ ճանապարհով:</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Controls & Questions */}
            <div className="flex-1 flex flex-col gap-6 w-full max-w-md">
              {/* Gender Question */}
              <div className="bg-white p-8 rounded-[3rem] shadow-2xl border-8 border-indigo-600">
                <div className="mb-6 text-center">
                  <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Ընտրիր ճիշտ հոդը</p>
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <div className="bg-indigo-50 p-4 rounded-2xl border-2 border-indigo-100 flex items-center gap-3">
                      <div className="text-indigo-600">{currentWord.icon}</div>
                      <p className="text-3xl font-black text-indigo-900 italic">___ {currentWord.name}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <button 
                      onClick={() => setSelectedGender('el')}
                      className={`py-4 rounded-2xl font-black text-2xl transition-all border-b-4 ${selectedGender === 'el' ? 'bg-indigo-600 border-indigo-800 text-white' : 'bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200'}`}
                    >
                      EL
                    </button>
                    <button 
                      onClick={() => setSelectedGender('la')}
                      className={`py-4 rounded-2xl font-black text-2xl transition-all border-b-4 ${selectedGender === 'la' ? 'bg-indigo-600 border-indigo-800 text-white' : 'bg-slate-100 border-slate-300 text-slate-600 hover:bg-slate-200'}`}
                    >
                      LA
                    </button>
                  </div>
                </div>

                <div className="h-px bg-slate-100 mb-6" />

                <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 text-center">Այնուհետև ընտրիր ուղղությունը</p>
                <div className="grid grid-cols-2 gap-4">
                  {DIRECTIONS.map((dir) => (
                    <button
                      key={dir.id}
                      disabled={!selectedGender}
                      onClick={() => handleMove(dir.id)}
                      className={`group p-4 rounded-[2rem] border-4 transition-all text-center flex flex-col items-center gap-2 ${!selectedGender ? 'opacity-50 grayscale' : 'bg-slate-50 border-slate-100 hover:border-indigo-300 hover:bg-indigo-50'}`}
                    >
                      <div className="text-indigo-600 group-hover:scale-110 transition-transform">
                        {dir.icon}
                      </div>
                      <div>
                        <p className="text-lg font-black text-slate-800 leading-none">{dir.label}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{dir.armenian}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Target Info */}
              <div className="bg-indigo-900 p-6 rounded-3xl shadow-xl border-4 border-white flex items-center justify-between text-white">
                <div className="flex items-center gap-3">
                  <Landmark className="w-8 h-8 text-indigo-300" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300">Նպատակակետ</p>
                    <p className="text-xl font-black italic">EL MUSEO</p>
                  </div>
                </div>
                <ChevronRight className="w-6 h-6 opacity-50" />
              </div>

              {/* Success Message */}
              <AnimatePresence>
                {gameState === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-emerald-500 p-8 rounded-[3rem] shadow-2xl border-8 border-emerald-700 text-white text-center"
                  >
                    <Trophy className="w-16 h-16 mx-auto mb-4" />
                    <h2 className="text-4xl font-black uppercase italic mb-2">Ապրե՜ս, Մալադեց:</h2>
                    <p className="text-lg font-bold mb-6">Դու հասար Թանգարան:</p>
                    <button 
                      onClick={startNewGame}
                      className="w-full py-4 bg-white text-emerald-600 rounded-full font-black uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-xl"
                    >
                      Կրկնել
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="fixed bottom-4 text-slate-400 font-black uppercase text-[10px] tracking-widest">
        El Museo • Recto • Izquierda • Derecha • Centro
      </footer>

      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
      `}} />
    </div>
  );
}
