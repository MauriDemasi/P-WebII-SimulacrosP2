import React, { useState, useEffect } from 'react';
import api from './services/api';
import GameList from './components/GameList';
import GameDetail from './components/GameDetail';
import './App.css';

function App() {
    const [games, setGames] = useState([]);
    const [selectedGame, setSelectedGame] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchGames();
    }, []);

    const fetchGames = async () => {
        setLoading(true);
        try {
            const response = await api.get('/videojuegos');
            setGames(response.data.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching games:', err);
            setError('CRITICAL_FAILURE: No se pudo establecer conexión con el núcleo de datos del sistema.');
        } finally {
            setLoading(false);
        }
    };

    const handleGameClick = async (id) => {
        setLoading(true);
        try {
            const response = await api.get(`/videojuegos/${id}`);
            setSelectedGame(response.data.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching game detail:', err);
            setError('DATA_CORRUPTION: Error en la transferencia del paquete de datos.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen p-4 md:p-12 selection:bg-primary/20">
            <header className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row justify-between items-center md:items-end gap-8">
                <div className="text-center md:text-left">
                    <div className="flex items-center gap-4 justify-center md:justify-start mb-2">
                        <div className="w-12 h-1 bg-primary rounded-full"></div>
                        <span className="text-xs font-black uppercase text-primary tracking-[0.6em]">EST. 2026</span>
                    </div>
                    <h1 className="text-8xl md:text-9xl font-black uppercase italic tracking-tighter leading-[0.8] drop-shadow-[0_4px_10px_black]">
                        Pixel<br/><span className="text-primary drop-shadow-[0_0_20px_var(--color-primary-glow)]">Forge</span>
                    </h1>
                    <p className="mt-4 text-slate-600 font-bold uppercase tracking-[0.4em] text-xs">
                        Advanced Neural Gaming Interface
                    </p>
                </div>
                
                <div className="bg-black/40 backdrop-blur-xl p-8 border border-white/5 rounded-3xl text-right hidden xl:block shadow-2xl">
                    <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-black uppercase text-slate-600 tracking-widest">Network Authority</span>
                        <span className="text-xl font-black italic uppercase italic">Authorized // USER_001</span>
                        <div className="flex items-center justify-end gap-2 text-green-500 text-xs font-bold uppercase">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></span>
                            Secure Link Active
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
                <section className="lg:col-span-7 flex flex-col">
                    <div className="flex justify-between items-center mb-8 bg-white/5 p-4 rounded-2xl border border-white/5">
                        <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-4 italic leading-none">
                            <span className="w-1.5 h-6 bg-primary rounded"></span>
                            Database Explorer
                        </h2>
                        {loading && (
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black text-primary animate-pulse">SYNCING</span>
                                <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                            </div>
                        )}
                    </div>
                    
                    {error && (
                        <div className="bg-red-500/10 border-2 border-red-500/20 text-red-500 p-8 rounded-3xl mb-12 font-black italic flex items-center gap-6">
                            <span className="text-4xl">!</span>
                            <p>{error}</p>
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-grow">
                        <GameList games={games} onGameClick={handleGameClick} />
                    </div>
                </section>
                
                <aside className="lg:col-span-5 h-full lg:sticky lg:top-12">
                    <GameDetail game={selectedGame} />
                </aside>
            </main>
            
            <footer className="max-w-7xl mx-auto mt-32 p-12 text-center border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30 grayscale hover:grayscale-0 transition-all duration-1000">
                <p className="text-[10px] font-black uppercase tracking-[0.5em]">Forge Network Operations // SP-II</p>
                <p className="text-[10px] font-black uppercase tracking-[0.5em]">&copy; 2026 Authorized Personnel Only</p>
            </footer>
        </div>
    );
}

export default App;
