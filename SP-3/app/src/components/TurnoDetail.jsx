import React from 'react';

const TurnoDetail = ({ turno }) => {
    if (!turno) {
        return (
            <div className="flex flex-col items-center justify-center h-full opacity-30 text-cyber-mint">
                <pre className="text-[10px] mb-4">
{`   _.._..,_,_
  (          )
   \`-.._..-'\n    ||  ||`}
                </pre>
                <p className="text-[11px] font-bold tracking-[0.3em] animate-pulse uppercase">Esperando señal patuna...</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8 font-mono animate-in fade-in slide-in-from-right-4 duration-500">
            {/* Paciente ID Header */}
            <div className="flex justify-between items-start border-b border-cyber-mint/20 pb-4">
                <div className="flex flex-col gap-1">
                    <span className="text-[10px] text-cyber-purple font-black">PACIENTE_PRIMARY_UID</span>
                    <h2 className="text-4xl font-black cyber-glow text-cyber-mint tracking-tighter uppercase italic">{turno.mascota}</h2>
                </div>
                <div className="text-right">
                    <span className="text-[10px] text-cyber-purple font-black">ID_TAG</span>
                    <p className="text-2xl font-black text-cyber-pink cyber-glow-pink">#{String(turno.id).padStart(4, '0')}</p>
                </div>
            </div>

            {/* General Info Grid */}
            <div className="grid grid-cols-1 gap-y-5">
                <div className="flex items-center gap-4">
                    <span className="w-40 shrink-0 text-cyber-purple text-xs font-bold uppercase tracking-widest">ESPECIE........</span>
                    <span className="text-cyber-mint font-bold underline decoration-cyber-mint/30 uppercase">{turno.especie || 'UNKNOWN'}</span>
                </div>

                <div className="flex items-center gap-4">
                    <span className="w-40 shrink-0 text-cyber-purple text-xs font-bold uppercase tracking-widest">PROPIETARIO....</span>
                    <span className="text-white uppercase italic">{turno.propietario}</span>
                </div>

                <div className="flex items-center gap-4">
                    <span className="w-40 shrink-0 text-cyber-purple text-xs font-bold uppercase tracking-widest">VETERINARIO....</span>
                    <span className="bg-cyber-purple/20 text-cyber-purple px-2 py-0.5 rounded font-bold underline">DR. {turno.veterinario}</span>
                </div>

                <div className="flex items-center gap-4 pt-2">
                    <span className="w-40 shrink-0 text-cyber-pink text-xs font-bold uppercase tracking-widest animate-pulse">TURNO_CONFIRMADO</span>
                    <span className="bg-cyber-pink text-cyber-bg px-4 py-1 text-xl font-black shadow-[0_0_15px_rgba(255,126,185,0.4)]">
                        {turno.hora} HS
                    </span>
                </div>
            </div>

            {/* Diagnostic Box */}
            <div className="mt-4 flex flex-col gap-2">
                <span className="text-[10px] text-cyber-purple font-black uppercase tracking-widest flex items-center gap-2">
                    <span className="text-cyber-pink">🐾</span> NOTAS_DIAGNOSTICO_MEMO
                </span>
                <div className="border border-cyber-mint/20 p-5 min-h-[120px] bg-black/40 relative">
                    <div className="absolute -bottom-2 -right-2 text-cyber-mint/10 font-bold text-4xl pointer-events-none">
                        PET_CARE
                    </div>
                    <p className="text-xs leading-relaxed text-cyber-mint/80 italic">
                        "{turno.motivo || 'No se registran anomalías en los sensores de ternura...'}"
                    </p>
                </div>
            </div>

            {/* Action Commands */}
            <div className="mt-4 flex gap-6">
                <button className="flex-grow py-3 border-2 border-cyber-mint text-cyber-mint font-black uppercase hover:bg-cyber-mint hover:text-cyber-bg transition-all hover:shadow-[0_0_20px_rgba(152,251,152,0.6)]">
                    Iniciar Consulta (Enter)
                </button>
                <button className="px-6 py-3 border-2 border-cyber-pink text-cyber-pink font-black uppercase hover:bg-cyber-pink hover:text-cyber-bg transition-all">
                    Historial (H)
                </button>
            </div>
        </div>
    );
};

export default TurnoDetail;
