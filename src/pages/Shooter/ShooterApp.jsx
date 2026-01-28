import React, { useState, useEffect, useRef } from 'react';
import './shooter.css';

const ShooterApp = () => {
    const [targets, setTargets] = useState([]);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [gameState, setGameState] = useState('menu'); // menu, playing, finished
    const gameAreaRef = useRef(null);

    const startGame = () => {
        setScore(0);
        setTimeLeft(30);
        setTargets([]);
        setGameState('playing');
    };

    const spawnTarget = () => {
        if (gameAreaRef.current) {
            const area = gameAreaRef.current.getBoundingClientRect();
            const size = Math.random() * 40 + 20; // 20-60px
            const x = Math.random() * (area.width - size);
            const y = Math.random() * (area.height - size);

            const newTarget = {
                id: Date.now() + Math.random(),
                x,
                y,
                size
            };

            setTargets(prev => [...prev, newTarget]);
        }
    };

    const hitTarget = (id) => {
        setScore(s => s + 100);
        setTargets(prev => prev.filter(t => t.id !== id));
    };

    useEffect(() => {
        if (gameState !== 'playing') return;

        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    setGameState('finished');
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        const spawner = setInterval(() => {
            if (targets.length < 5) {
                spawnTarget();
            }
        }, 600);

        return () => {
            clearInterval(timer);
            clearInterval(spawner);
        };
    }, [gameState, targets]);

    return (
        <div className="shooter-container">
            <div className="shooter-ui">
                <h1>PROTOCOLO DE OBJETIVO</h1>
                <div className="stats">
                    <p>TIEMPO: {timeLeft}s</p>
                    <p>PUNTUACIÓN: {score}</p>
                </div>
            </div>

            <div className="game-area" ref={gameAreaRef}>
                {gameState === 'menu' && (
                    <div className="overlay">
                        <button onClick={startGame}>INICIAR SIMULACIÓN</button>
                    </div>
                )}

                {gameState === 'finished' && (
                    <div className="overlay">
                        <h2>SIMULACIÓN TERMINADA</h2>
                        <p>PUNTUACIÓN FINAL: {score}</p>
                        <button onClick={startGame}>REINTENTAR</button>
                    </div>
                )}

                {gameState === 'playing' && targets.map(target => (
                    <div
                        key={target.id}
                        className="target"
                        onMouseDown={() => hitTarget(target.id)}
                        style={{
                            left: target.x,
                            top: target.y,
                            width: target.size,
                            height: target.size
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default ShooterApp;
