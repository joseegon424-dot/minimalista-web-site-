import React, { useState, useEffect } from "react";
import gsap from "gsap";

const Equilibrium = ({ onBalanceChange }) => {
    const [balance, setBalance] = useState(50); // 0 = Full Light, 100 = Full Dark

    const handleMouseMove = (e) => {
        // Only if dragging (simplified logic for now, using click/hover)
        // For this implementation, we'll make it follow mouse X position relative to screen width
        const x = e.clientX;
        const width = window.innerWidth;
        const percentage = (x / width) * 100;

        // Update visual state via parent or local context
        // Debounce or frame-limit this in production
        // setBalance(percentage); 
        // onBalanceChange(percentage);
    };

    // Simplified interaction: Click to toggle or Drag slider
    // We'll implement a draggable slider logic

    useEffect(() => {
        // Determine initial state styling
        document.body.style.setProperty('--balance', balance + '%');

        // Update global colors based on balance for a "mix" effect or hard swap
        if (balance > 50) {
            document.body.classList.add('dark-mode');
            document.body.classList.remove('light-mode');
        } else {
            document.body.classList.add('light-mode');
            document.body.classList.remove('dark-mode');
        }
    }, [balance]);

    const handleSliderChange = (e) => {
        const val = e.target.value;
        setBalance(val);
        onBalanceChange(val);
    };

    return (
        <div className="equilibrium-container">
            <div className="equilibrium-label">Equilibrio</div>
            <input
                type="range"
                min="0"
                max="100"
                value={balance}
                onChange={handleSliderChange}
                className="equilibrium-track"
                style={{
                    appearance: 'none',
                    background: `linear-gradient(90deg, #f0f0f0 ${balance}%, #0a0a0a ${balance}%)`,
                    outline: 'none',
                    opacity: 0.7,
                    transition: 'opacity .2s'
                }}
            />
        </div>
    );
};

export default Equilibrium;
