import React from 'react';

/**
 * Footer Component
 * Renders the system status and copyright information.
 * 
 * @returns {JSX.Element}
 */
const Footer = () => {
    return (
        <footer>
            <div className="footer-content">
                <div className="status-indicator">
                    <span className="dot"></span>
                    Online: welcome in the world of React
                </div>
            </div>
        </footer>
    );
};

export default Footer;
