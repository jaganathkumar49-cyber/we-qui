import React from 'react';
import '../index.css';

const AngryPopup = () => {
    return (
        <div className="angry-overlay">
            <div className="angry-popup">
                <div className="angry-emoji">🤬</div>
                <h2>WRONG!</h2>
                <p>DON'T YOU EVEN KNOW THIS?!</p>
            </div>
        </div>
    );
};

export default AngryPopup;
