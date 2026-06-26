import React from 'react';
import TurnoItem from './TurnoItem';

const TurnoList = ({ turnos, onTurnoClick, activeId }) => {
    if (!turnos || turnos.length === 0) {
        return (
            <div className="p-8 text-center text-slate-400 italic">
                No hay turnos programados.
            </div>
        );
    }

    return (
        <div className="px-4 py-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] px-4 mb-4">Agenda de Hoy</h3>
            {turnos.map(turno => (
                <TurnoItem 
                    key={turno.id} 
                    turno={turno} 
                    onClick={onTurnoClick} 
                    activeId={activeId}
                />
            ))}
        </div>
    );
};

export default TurnoList;
