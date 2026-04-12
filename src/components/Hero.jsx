import React from 'react';

/**
 * Hero Component
 * Displays the main value proposition and call to action.
 * Preserves the single-viewport dynamic year logic.
 * 
 * @param {Object} props
 * @param {number} props.year - The current year to display
 * @param {Function} props.onAction - Callback for the main button click
 * @returns {JSX.Element}
 */
const Hero = ({ year, onAction }) => {
    return (
        <main className="main-card">
            {/* JSX Exercise logic preserved */}
            <div className="year-badge">Year {year}</div>

            <section className="hero-section">
                <h1>My AI Journey Begins</h1>
            </section>

            <p className="description">
                Welcome to the Day 1 React Assesment.
            </p>

        </main>
    );
};

export default Hero;
