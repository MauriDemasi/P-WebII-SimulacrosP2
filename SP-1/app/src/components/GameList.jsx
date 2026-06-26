import React from 'react';
import GameItem from './GameItem';

const GameList = ({ games, onGameClick }) => {
    if (!games || games.length === 0) {
        return <p>No hay videojuegos disponibles en este momento.</p>;
    }

    return (
        <div className="game-list">
            {games.map(game => (
                <GameItem 
                    key={game.id} 
                    game={game} 
                    onClick={onGameClick} 
                />
            ))}
        </div>
    );
};

export default GameList;
