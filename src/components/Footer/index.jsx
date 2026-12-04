import React from 'react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer style={{ backgroundColor: '#111418', color: '#FFFFFF', padding: '2rem 0', textAlign: 'center' }}>
            <p>Copyright © {currentYear} Maicon W. S. Tomasi - All Rights Reserved.</p>
        </footer>
    );
};

export default Footer;
