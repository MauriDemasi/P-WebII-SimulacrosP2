import React from 'react';
import ClaseItem from './ClaseItem';

const ClaseList = ({ clases, onClaseClick, activeId }) => {
    if (!clases || clases.length === 0) {
        return <p className="p-8 text-center text-xs font-black uppercase text-slate-700 italic">No hay clases disponibles.</p>;
    }

    return (
        <div className="flex flex-col">
            {clases.map(clase => (
                <ClaseItem 
                    key={clase.id} 
                    clase={clase} 
                    onClick={onClaseClick} 
                    activeId={activeId}
                />
            ))}
        </div>
    );
};

export default ClaseList;
