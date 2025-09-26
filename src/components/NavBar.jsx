import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import './styles/Navbar.css';

function Navbar({ username, onLogout, venditore = 0 }) {
    const navigate = useNavigate();
    const searchIcon = "/images/icons_ricerca.png";
    const [isOpen, setIsOpen] = useState(false);

    const handleCategoryChange = (event) => {
        const selectedCategory = event.target.value; 
        if (selectedCategory) {
            navigate(`/products/${selectedCategory}`); 
        }
    };

    return (
        <header className="header-navbar-container">
    <div className="Navbar">
        <img 
            src="https://res.cloudinary.com/dkzsiptl4/image/upload/ehu5r2kwg2mdeqqnut2d" 
            alt="SalentoFood Logo" 
            className="nav-logo" 
        />
        <div className="search-container">
            <input type="text" placeholder="Cerca prodotto" />
            <button className="search-button">
                <img src={searchIcon} alt="Search" />
            </button>
        </div>
        <div>
            {username ? (
                <>
                    <span className='hello'>Benvenuto {username}</span>
                    <button className="logout-button" onClick={onLogout} >Logout</button>
                </>
            ) : (
                <>
                    <Link to="/register">
                        <button>Registrati</button>
                    </Link>
                    <Link to="/login">
                        <button>Login</button>
                    </Link>
                </>
            )}
            <Link to="/cart" className="cart-icon">🛒</Link>
        </div>
        <div
            className={`nav-toggle ${isOpen ? "open" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
        >
            <div className="bar"></div>
        </div>
    </div>
    
    <div className={`navbar ${isOpen ? "open" : ""}`}>
        <ul className="nav-items">
            <p className="ciao2"><Link to="/">Home</Link></p>
            <p className='ciao2'>
                <select className="ciao2" onChange={handleCategoryChange} defaultValue="">
                    <option value="" disabled>Categoria</option>
                    <option value="salato">Salato</option>  
                    <option value="dolce">Dolce</option>
                    <option value="bevande">Bevande</option>
                    <option value="souvenir">Souvenir</option>
                </select>
            </p>
            <p><a href="#footer">Contatti</a></p>
            {venditore === 0 && (
                <p><Link to="/dashboard">Dashboard</Link></p>
            )}
        </ul>
    </div>
</header>

    );
}

export default Navbar;
