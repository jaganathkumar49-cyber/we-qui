import React from 'react';
import '../index.css';

const TickAnimation = () => {
    return (
        <div className="tick-container">
            <svg className="tick-svg" viewBox="0 0 52 52">
                <circle className="tick-circle" cx="26" cy="26" r="25" fill="none" />
                <path className="tick-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" />
            </svg>
        </div>
    );
};

export default TickAnimation;
