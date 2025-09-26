import React from 'react';
import './styles/Product.css'; 

const Product = ({ id, name, description, price, amount, img }) => {
    const imageUrl = `https://res.cloudinary.com/dkzsiptl4/image/upload/${img}`; 

    return (
        <div className="product-card"> {}
            <img src={imageUrl} alt={name} />
            <h2>{name}</h2>
            <p>{description}</p>
            <p>Prezzo: €{price.toFixed(2)}</p>
            <p>Disponibilità: {amount}</p>
        </div>
    );
};

export default Product;
