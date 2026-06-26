import React from 'react';

const ClaseDetail = ({ clase }) => {
    if (!clase) {
        return (
            <div className="bg-gym-gray/30 border-2 border-dashed border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
                <h2 className="text-2xl font-black uppercase italic tracking-tighter opacity-20">Selecciona Entrenamiento</h2>
                <p className="text-[8px] font-black uppercase tracking-[0.4em] opacity-10 mt-2">Modo Standby // CRM</p>
            </div>
        );
    }

    return (
        <div className="bg-white text-black rounded-2xl overflow-hidden shadow-2xl relative max-h-full flex flex-col">
            {/* Header Compacto */}
            <div className="h-28 bg-black relative flex items-end p-6 overflow-hidden flex-none">
                <div className="absolute inset-0 opacity-20">
                     <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern id="diag-small" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                                <rect width="1px" height="10" fill="white" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#diag-small)" />
                    </svg>
                </div>
                <div className="absolute top-4 right-6 uppercase italic font-black text-primary text-[10px] border border-primary px-2">
                    REPORTE // 0{clase.id}
                </div>
                <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white leading-none relative z-10">
                    Detalle de <span className="text-primary tracking-normal">Clase</span>
                </h2>
            </div>

            <div className="p-6 space-y-4 grow overflow-hidden">
                <div className="border-b-2 border-black/10 pb-2">
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#999]">Nombre de la Clase</span>
                    <h3 className="text-2xl font-black uppercase italic tracking-tight">{clase.nombre}</h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-black text-white p-3 rounded-xl">
                        <span className="text-[8px] font-black uppercase tracking-widest opacity-50">Instructor / Prof.</span>
                        <p className="text-md font-black uppercase italic tracking-tighter text-primary truncate">{clase.profesor}</p>
                    </div>
                    <div className="bg-primary text-white p-3 rounded-xl">
                        <span className="text-[8px] font-black uppercase tracking-widest opacity-80">Día y Horario</span>
                        <p className="text-md font-black uppercase italic tracking-tighter">{clase.horario}</p>
                    </div>
                </div>

                <div className="bg-gym-gray p-4 rounded-xl text-white flex justify-between items-center group">
                    <div>
                        <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-50">Cupos Disponibles</span>
                        <div className="flex items-baseline gap-2 mt-1">
                            <span className="text-4xl font-black italic tracking-tighter leading-none">{clase.cupoMaximo}</span>
                            <span className="text-xs font-black opacity-30 uppercase italic">/ 15 TOTAL</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <span className="text-[8px] font-black uppercase tracking-[0.2em] opacity-50 block">Ubicación</span>
                        <span className="text-sm font-black text-yellow-400 italic uppercase underline decoration-yellow-400/30">
                            {clase.salon || 'Sede Central'}
                        </span>
                    </div>
                </div>

                <div className="bg-black/5 p-4 rounded-xl border border-black/5">
                    <span className="text-[8px] font-black uppercase tracking-[0.2em] text-[#999] mb-1 block">Descripción del Entrenamiento</span>
                    <p className="text-xs leading-tight font-medium text-black/60 italic line-clamp-2">
                        "{clase.descripcion}"
                    </p>
                </div>

                <button className="coke-button w-full text-md py-4 mt-1">
                    CONFIRMAR INSCRIPCIÓN
                </button>
            </div>
            
            <div className="absolute top-2 left-6 opacity-5 font-black italic text-4xl pointer-events-none select-none uppercase">
                GYM
            </div>
        </div>
    );
};

export default ClaseDetail;
