import React from 'react';
import '../index.css';

const CutePopup = () => {
    return (
        <div className="cute-overlay">
            <div className="cute-popup">
                <div className="cute-emoji">🎉✨</div>
                <h2>You are Right!</h2>
                <p>Amazing job! Keep it up!</p>
            </div>
        </div>
    );
};

export default CutePopup;
