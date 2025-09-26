import React from 'react';
import './styles/Footer.css'; // Importa il file CSS

const Footer = () => {
    return (
        <footer id="footer" className="footer">
            <div className="footer-content">
                <ul>
                    <li><a href="#">Email: info@gmail.com</a></li>
                    <li><a href="#">Telefono: +39 123456789</a></li>
                    <li><a href="#">Posizione: Matino, via Roma</a></li>
                </ul>
            </div>
            <div className="footer-bottom">
                <p>© 2024 SalentoFood - All Rights Reserved</p>
            </div>
        </footer>
    );
};
export default Footer;
