import React from 'react';

const GameDetail = ({ game }) => {
    if (!game) {
        return (
            <div className="neo-panel flex flex-col items-center justify-center h-full min-h-[400px] text-center space-y-4 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
                <div className="w-20 h-20 border-2 border-primary/20 rounded-full flex items-center justify-center animate-pulse">
                    <span className="text-4xl text-primary/30">?</span>
                </div>
                <p className="text-xl font-bold uppercase tracking-widest italic">Waiting for Input...</p>
                <p className="text-xs text-slate-500 uppercase tracking-[0.3em]">Neural link standby</p>
            </div>
        );
    }

    return (
        <div className="neo-panel relative overflow-hidden h-full">
            <div className="scanline"></div>
            
            <div className="flex justify-between items-start mb-8 relative z-20">
                <div>
                    <h2 className="text-5xl font-black uppercase italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500 leading-none">
                        Ficha <span className="text-primary drop-shadow-[0_0_10px_var(--color-primary-glow)]">Técnica</span>
                    </h2>
                    <p className="text-[10px] font-black uppercase text-slate-600 tracking-[0.4em] mt-2">
                        Hardware Profile // Unit 0{game.id}
                    </p>
                </div>
                <div className="bg-primary/10 border border-primary/20 p-2 rounded text-primary text-[10px] font-black uppercase">
                    Active
                </div>
            </div>

            <div className="space-y-4 relative z-20">
                <div className="bg-black/20 p-4 rounded-xl border border-white/5 group hover:border-primary/30 transition-all">
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-1">Title Designation</span>
                    <span className="text-2xl font-black uppercase italic tracking-tight">{game.titulo}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-1">Class // Genre</span>
                        <span className="text-sm font-bold text-primary italic uppercase tracking-wider">{game.genero}</span>
                    </div>
                    <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-1">Inventory Sync</span>
                        <span className={`text-sm font-bold uppercase tracking-wider ${game.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                            {game.stock > 0 ? `${game.stock} Units Available` : 'Depleted'}
                        </span>
                    </div>
                </div>

                <div className="bg-primary/5 p-6 rounded-2xl border border-primary/10 shadow-[inner_0_2px_10px_rgba(0,0,0,0.3)]">
                    <span className="text-[10px] font-black text-primary/60 uppercase tracking-widest block mb-1">Market Value</span>
                    <span className="text-5xl font-black italic tracking-tighter text-primary">
                        ${game.precio}
                    </span>
                </div>

                <div className="bg-black/40 p-6 rounded-2xl border border-white/5 min-h-[120px]">
                    <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest block mb-3">Operational Briefing</span>
                    <p className="text-sm text-slate-400 leading-relaxed italic">
                        "{game.descripcion}"
                    </p>
                </div>
            </div>

            <button className="neon-button w-full mt-8 flex items-center justify-center gap-3 italic group z-20">
                <span>EXECUTE TRANSACTION</span>
                <span className="text-xl group-hover:translate-x-2 transition-transform">&rarr;</span>
            </button>
            
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
        </div>
    );
};

export default GameDetail;
