import React from 'react';

const GameItem = ({ game, onClick }) => {
    return (
        <div 
            className="neo-item cursor-pointer group flex flex-col justify-between h-48" 
            onClick={() => onClick(game.id)}
        >
            <div>
                <span className="text-[10px] font-black text-primary/60 uppercase tracking-[0.2em] block mb-1">
                    System Entry #{game.id}
                </span>
                <h3 className="text-2xl font-black text-slate-100 group-hover:text-primary transition-colors tracking-tight leading-tight uppercase italic underline decoration-transparent group-hover:decoration-primary">
                    {game.titulo}
                </h3>
            </div>
            
            <div className="flex justify-between items-end border-t border-white/5 pt-4">
                <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest bg-black/20 px-2 py-1 rounded">
                    {game.genero}
                </span>
                <div className="text-right">
                    <span className="block text-[8px] uppercase text-slate-600 font-bold">Base Price</span>
                    <span className="text-2xl font-black text-primary drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]">
                        ${game.precio}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default GameItem;
