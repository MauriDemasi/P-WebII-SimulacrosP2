import React, { useState, useEffect } from 'react';
import api from './services/api';
import ClaseList from './components/ClaseList';
import ClaseDetail from './components/ClaseDetail';
import './App.css';

function App() {
    const [clases, setClases] = useState([]);
    const [selectedClase, setSelectedClase] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchClases();
    }, []);

    const fetchClases = async () => {
        setLoading(true);
        try {
            const response = await api.get('/clases');
            setClases(response.data.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching classes:', err);
            setError('FALLO_SISTEMA: Sin conexión con la red central.');
        } finally {
            setLoading(false);
        }
    };

    const handleClaseClick = async (id) => {
        setLoading(true);
        try {
            const response = await api.get(`/clases/${id}`);
            setSelectedClase(response.data.data);
            setError(null);
        } catch (err) {
            console.error('Error fetching class detail:', err);
            setError('ERROR_DATOS: Fallo al sincronizar el perfil seleccionado.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen flex flex-col bg-black text-white font-sans overflow-hidden">
            {/* 1. CABECERA (Top Bar) */}
            <nav className="bg-primary py-3 px-6 h-16 flex-none flex justify-between items-center z-50 shadow-2xl border-b-4 border-black/20">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded flex items-center justify-center -rotate-3">
                        <span className="text-primary font-black text-xs uppercase italic">GYM</span>
                    </div>
                    <h1 className="text-xl font-black uppercase italic tracking-tighter">SINDICATO <span className="text-black/50">ATHLETICS</span></h1>
                </div>
                <div className="flex items-center gap-6">
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80 hidden md:block">
                        Consola de Gestión // CRM GIMNASIO
                    </div>
                    <div className="w-10 h-10 rounded-full bg-black/20 border border-white/20 flex items-center justify-center text-xs font-bold italic">
                        UA
                    </div>
                </div>
            </nav>

            {/* 2. BODY (Layout Cabecera-Detalle) */}
            <div className="grow flex overflow-hidden">
                {/* LISTA (Sidebar Izquierdo / Master) */}
                <aside className="w-80 md:w-96 flex-none flex flex-col border-r-2 border-white/5 bg-gym-gray overflow-hidden">
                    <div className="p-4 bg-black/40 border-b border-white/5 flex justify-between items-center">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500 italic">Explorar Registro</span>
                        {loading && <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>}
                    </div>
                    
                    {error && <div className="p-4 bg-red-600/20 text-red-500 text-[10px] font-bold uppercase">{error}</div>}

                    <div className="grow overflow-y-auto custom-scrollbar">
                        <ClaseList clases={clases} onClaseClick={handleClaseClick} activeId={selectedClase?.id} />
                    </div>
                </aside>

                {/* DETALLE (Content Area / Detailed View) */}
                <main className="grow flex flex-col bg-[#050505] overflow-hidden relative p-6">
                    <ClaseDetail clase={selectedClase} />
                    
                    {/* Branding Watermark */}
                    <div className="absolute bottom-10 right-10 opacity-5 pointer-events-none select-none">
                         <p className="text-[120px] font-black italic uppercase leading-none transform rotate-[-5deg]">FORGE</p>
                    </div>
                </main>
            </div>
        </div>
    );
}

export default App;
