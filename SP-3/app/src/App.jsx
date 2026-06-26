import React, { useState, useEffect } from 'react';
import api from './services/api';
import TurnoList from './components/TurnoList';
import TurnoDetail from './components/TurnoDetail';
import './App.css';

function App() {
    const [turnos, setTurnos] = useState([]);
    const [selectedTurno, setSelectedTurno] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchTurnos();
    }, []);

    const fetchTurnos = async () => {
        setLoading(true);
        try {
            const response = await api.get('/turnos');
            setTurnos(response.data.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching appointments:', err);
            setError('PET_LINK_ERROR: No se pudo conectar con el refugio (╥﹏╥)');
        } finally {
            setLoading(false);
        }
    };

    const handleTurnoClick = async (id) => {
        setLoading(true);
        try {
            const response = await api.get(`/turnos/${id}`);
            setSelectedTurno(response.data.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching appointment detail:', err);
            setError('DATA_PAW_EXCEPTION: Error al leer la huella del paciente');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen w-full flex flex-col p-6 crt-pet-effect relative">
            
            {/* Header Cyber-Pet */}
            <header className="flex-none flex justify-between items-center mb-8 border-b-2 border-dashed border-cyber-mint/20 pb-4">
                <div className="font-mono text-xs leading-none">
                    <pre className="text-cyber-pink">
{`   /\\_/\\  
  ( o.o ) 
   > ^ < `}
                    </pre>
                </div>
                <div className="text-center">
                    <h1 className="text-3xl font-black italic tracking-tighter cyber-glow text-cyber-mint uppercase">
                        Pixel<span className="text-cyber-pink">Paw</span> Console
                    </h1>
                    <p className="text-[10px] font-bold text-cyber-purple tracking-[0.5em] uppercase mt-1">
                        Friendly Veterinary Terminal v4.0.1
                    </p>
                </div>
                <div className="text-right font-mono text-[10px]">
                    <p>STATUS: <span className="text-cyber-pink blink-paw">CONNECTED</span></p>
                    <p>ROOM: HUB-PET-01</p>
                </div>
            </header>

            {/* Main Area */}
            <div className="flex-grow flex gap-8 overflow-hidden">
                
                {/* Sidebar (Agenda) */}
                <aside className="w-80 flex flex-col gap-4">
                    <div className="terminal-box flex-grow overflow-hidden flex flex-col">
                        <p className="text-cyber-purple font-black uppercase text-[11px] mb-4 border-b border-cyber-purple/20 pb-2 flex justify-between">
                            <span>» Calendario Hoy</span>
                            <span className="text-cyber-mint animate-pulse">●</span>
                        </p>
                        <div className="flex-grow overflow-y-auto custom-scrollbar">
                            <TurnoList turnos={turnos} onTurnoClick={handleTurnoClick} activeId={selectedTurno?.id} />
                        </div>
                    </div>
                </aside>

                {/* Detail (Profile) */}
                <main className="flex-grow terminal-box relative overflow-hidden flex flex-col">
                    <div className="absolute top-2 right-4 opacity-10 pointer-events-none">
                        <pre className="text-xs">
{`    |\\__/,|   (\`\\
  _.|o o  |_   ) )
-(((---(((--------`}
                        </pre>
                    </div>
                    
                    <p className="text-cyber-pink font-black uppercase text-[11px] mb-6 border-b border-cyber-pink/20 pb-2">
                        » Expediente Paciente Seleccionado
                    </p>

                    <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
                        {loading && !selectedTurno ? (
                            <div className="h-full flex items-center justify-center">
                                <p className="animate-pulse text-cyber-purple text-xl italic">Leyendo microchip patuno...</p>
                            </div>
                        ) : (
                            <TurnoDetail turno={selectedTurno} />
                        )}
                    </div>
                </main>
            </div>

            {/* Footer Friendly-Keys */}
            <footer className="flex-none mt-6 flex justify-between items-center text-[11px] border-t-2 border-dashed border-cyber-mint/20 pt-4 px-2">
                <div className="flex gap-6">
                    <span className="text-cyber-purple"><strong className="text-white">F1</strong> Ayuda</span>
                    <span className="text-cyber-purple"><strong className="text-white">F5</strong> Refrescar</span>
                    <span className="text-cyber-purple"><strong className="text-white">F12</strong> Salir</span>
                </div>
                <div className="text-cyber-pink font-bold italic underline">
                    {turnos.length} PACIENTES EN ESPERA (✿◠‿◠)
                </div>
            </footer>

            {/* Error Kawaii */}
            {error && (
                <div className="absolute inset-0 bg-cyber-bg/90 flex items-center justify-center z-[200] backdrop-blur-sm">
                    <div className="terminal-box border-cyber-pink text-center max-w-sm">
                        <p className="text-cyber-pink font-black mb-4">!! CRITICAL_UPPS (·︿·) !!</p>
                        <p className="mb-8 text-cyber-mint text-sm italic">{error}</p>
                        <button onClick={() => setError(null)} className="w-full py-2 bg-cyber-pink text-cyber-bg font-black uppercase hover:bg-white transition-colors">Volver a intentar</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;
