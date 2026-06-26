import React from 'react';

const TurnoItem = ({ turno, onClick, activeId }) => {
    const isActive = activeId === turno.id;

    return (
        <div 
            className={`cursor-default px-3 py-2 mb-1 border-l-4 transition-all ${isActive ? 'bg-cyber-mint text-cyber-bg border-white shadow-[0_0_15px_rgba(152,251,152,0.5)]' : 'border-cyber-purple/20 text-cyber-mint hover:bg-cyber-mint/10'}`}
            onClick={() => onClick(turno.id)}
        >
            <div className="flex justify-between font-mono text-[13px] items-center">
                <span className="font-bold flex items-center gap-2">
                    {isActive ? '🐾' : '  '} {turno.mascota}
                </span>
                <span className={`text-[10px] ${isActive ? 'text-cyber-bg font-black' : 'text-cyber-pink'}`}>
                    [{turno.hora} HS]
                </span>
            </div>
        </div>
    );
};

export default TurnoItem;
