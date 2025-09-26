import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom"; 
import './styles/ProductDetails.css'; 

const ProductDetails = () => {
    const { productId } = useParams(); 
    const [product, setProduct] = useState(null);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    useEffect(() => {
        axios.get(`http://localhost:5000/api/getProductDetails?id=${productId}`) 
            .then(res => {
                setProduct(res.data);
            })
            .catch(err => {
                console.error('Error fetching product details:', err);
                setError('Error fetching product details.');
            });
    }, [productId]);

    const addToCart = () => {
        axios.post('http://localhost:5000/api/cart', {
            userId: 1, // ID dell'utente 
            product: product.name,
            productID: product.id, 
            quantity: quantity 
        })
            .then(res => {
                console.log(res.data.message);
                
            })
            .catch(err => {
                console.error('Error adding product to cart:', err);
            });
    };

    if (!product) {
        return <p>Caricamento del prodotto...</p>;
    }

    const imageUrl = `https://res.cloudinary.com/dkzsiptl4/image/upload/${product.img}`; // URL dell'immagine da Cloudinary

    return (
        <div className="product-details">
            {error && <p>{error}</p>}

            <div className="product-image">
                <img src={imageUrl} alt={product.name} /> {/* Mostra l'immagine */}
            </div>
            <div className="product-info">
                <h1>{product.name}</h1>
                <p>{product.description}</p>
                <p>Prezzo: €{product.price.toFixed(2)}</p>

                {/* Selezione della quantità */}
                <label htmlFor="quantity">Quantità:</label>
                <select
                    id="quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))} // Aggiorna lo stato della quantità
                >
                    {[...Array(15).keys()].map(i => (
                        <option key={i + 1} value={i + 1}>{i + 1}</option> 
                    ))}
                </select>

                {/* Mostra "Non disponibile" se la quantità è 0 */}
                {product.amount > 0 ? (
                    <button onClick={addToCart} className="add-to-cart-button">
                        Aggiungi al carrello
                    </button>
                ) : (
                    <p className="unavailable">Non disponibile</p>
                )}
            </div>
        </div>
    );
};

export default ProductDetails;
