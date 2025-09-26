import React from "react";
import { Link } from 'react-router-dom'; // Importa Link da react-router-dom
import "./styles/Category.css";

const categories = [
    { id: 1, name: 'Salato', img: 'https://res.cloudinary.com/dkzsiptl4/image/upload/azujduvjgqlmrp5gyrda' },
    { id: 2, name: 'Dolce', img: 'https://res.cloudinary.com/dkzsiptl4/image/upload/sc6kmijyr5cnzncabjwy' },
    { id: 3, name: 'Bevande', img: 'https://res.cloudinary.com/dkzsiptl4/image/upload/ysoxbdnzp744tfyx2swx' },
    { id: 4, name: 'Souvenir', img: 'https://res.cloudinary.com/dkzsiptl4/image/upload/mqqdsut0ozyv5wwspxxi' }
];

function Categories() {
    return (
        <div className="categorie-container">
            
            <div className="categorie-grid">
                {categories.map(category => (
                    <Link key={category.id} to={`/products/${category.name.toLowerCase()}`} className="categoria-card"> {}
                        <img src={category.img} alt={category.name} />
                        <h3>{category.name}</h3>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Categories;
