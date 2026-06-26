import React from 'react';

const ClaseItem = ({ clase, onClick, activeId }) => {
    const isActive = activeId === clase.id;

    return (
        <div 
            className={`
                group cursor-pointer p-5 border-b border-white/5 transition-all duration-200
                ${isActive ? 'bg-primary text-white border-l-8 border-l-black -skew-x-2' : 'hover:bg-white/5 text-slate-400'}
            `}
            onClick={() => onClick(clase.id)}
        >
            <div className="flex justify-between items-start">
                <span className={`text-[9px] font-black uppercase tracking-widest ${isActive ? 'text-white/50' : 'text-slate-600'}`}>
                    ID #0{clase.id} // CUPO: {clase.cupoMaximo}
                </span>
                <div className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-white animate-pulse' : 'bg-primary'}`}></div>
            </div>
            
            <h3 className={`text-xl font-black uppercase italic tracking-tighter mt-1 ${isActive ? 'text-white' : 'group-hover:text-white'}`}>
                {clase.nombre}
            </h3>
            
            <div className="flex justify-between items-center mt-3">
                <span className={`text-[10px] font-bold uppercase ${isActive ? 'text-black font-black' : 'text-slate-500'}`}>
                    PROF. {clase.profesor}
                </span>
                <span className={`text-xs font-black italic ${isActive ? 'text-black' : 'text-primary'}`}>
                    {clase.horario}
                </span>
            </div>
        </div>
    );
};

export default ClaseItem;
