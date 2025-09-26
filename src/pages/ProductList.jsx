import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useParams } from 'react-router-dom'; 
import Product from "../components/Products";
import './styles/ProductList.css';
import Link from "../components/Link";

const ProductList = () => {
    const { category } = useParams(); // Ottieni la categoria dall'URL
    const [products, setProducts] = useState([]);
    const [error, setError] = useState(null);

    const fetchProducts = () => {
        axios.get(`http://localhost:5000/api/getProducts?category=${category}`) 
            .then(res => {
                console.log('Dati ricevuti:', res.data); // Stampa i dati ricevuti
                setProducts(res.data); // Aggiorna lo stato con i dati ricevuti
            })
            .catch(err => {
                console.error('Error fetching products:', err);
                setError('Error fetching products.'); // Gestisci l'errore
            });
    };

    useEffect(() => {
        fetchProducts();
    }, [category]); // Usa category come dipendenza

    return (
        <div>
            {error && <p>{error}</p>}
            <div className={category !== "bevande" ? "product-list" : "bevande-card-img"}>
                {products.map(product => (
                    <Link to={`/product/${product.id}`} key={product.id}> {/* Aggiungi un Link per navigare */}
                        <Product
                            id={product.id}
                            name={product.name}
                            description={product.description}
                            price={product.price}
                            amount={product.amount}
                            img={product.img}
                        />
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
