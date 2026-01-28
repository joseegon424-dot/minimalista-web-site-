import React, { useState, useEffect } from 'react';
import './pomodoro.css';

const PomodoroApp = () => {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // focus, break

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Play sound or alert here in real app
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => {
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setIsActive(false);
        setTimeLeft(newMode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className={`pomodoro-container ${mode}`}>
            <div className="pomodoro-circle">
                <div className="timer-display">{formatTime(timeLeft)}</div>
                <div className="status-label">{mode === 'focus' ? 'ENFOQUE' : 'DESCANSO'}</div>
            </div>

            <div className="controls">
                <button className="control-btn main" onClick={toggleTimer}>
                    {isActive ? 'DETENER' : 'INICIAR'}
                </button>
                <button className="control-btn" onClick={resetTimer}>REINICIAR</button>
            </div>

            <div className="mode-switch">
                <button
                    className={mode === 'focus' ? 'active' : ''}
                    onClick={() => switchMode('focus')}
                >
                    MODO ENFOQUE
                </button>
                <button
                    className={mode === 'break' ? 'active' : ''}
                    onClick={() => switchMode('break')}
                >
                    MODO DESCANSO
                </button>
            </div>
        </div>
    );
};

export default PomodoroApp;
