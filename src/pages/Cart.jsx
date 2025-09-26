/*Carrello*/
import React, { useEffect, useState } from "react";
import axios from "axios";
import './styles/Cart.css';

function Cart() {
    const [cartItems, setCartItems] = useState([]);
    const [error, setError] = useState(null);
    const userId = 1; // Sostituisci con l'ID dell'utente attualmente autenticato

    useEffect(() => {
        fetchCartItems();
    }, []);

    const fetchCartItems = async () => {
        try {
            const response = await axios.get(`http://localhost:5000/api/cart`, {
                params: { userId }
            });
            setCartItems(response.data);
            console.log(response.data);

        } catch (error) {
            console.error('Errore nella visualizzazione del carrello', error);

        }
    }

    const removeFromCart = async (productId, quantity) => {
        
        try {
            await axios.delete('http://localhost:5000/api/cart', {
                data: { userId, productId, quantity } // Passa l'ID dell'utente, del prodotto e la quantità da rimuovere
            });
            fetchCartItems(); // Aggiorna il carrello dopo la rimozione
        } catch (err) {
            console.error('Errore nella rimozione del prodotto dal carrello:', err.response ? err.response.data : err);
        }
    };

    const updateQuantity = async (cartId, productId, newQuantity) => {
        console.log(`Aggiornamento della quantità per prodotto ${productId} a ${newQuantity}`);
        try {
            const response = await axios.put('http://localhost:5000/api/cart', {
                cartId,
                productId,
                quantity: newQuantity // Assicurati di passare il valore corretto
            });
            console.log('Risposta dell\'aggiornamento:', response.data);
            fetchCartItems(); // Aggiorna il carrello dopo l'aggiornamento
        } catch (err) {
            console.error('Errore nell\'aggiornare la quantità del prodotto:', err.response ? err.response.data : err);
        }
    };

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="cart">
            <h1>Carrello</h1>
            {cartItems.length === 0 ? (
                <p>Il carrello è vuoto.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Prodotto</th>
                            <th>Prezzo</th>
                            <th>Quantità</th>
                            <th>Totale</th>
                            <th>Azioni</th>
                        </tr>
                    </thead>
                    <tbody>
                        {cartItems.map(item => (
                            <tr key={item.productId}>
                                <td>{item.nome}</td>
                                <td>€{item.prezzo.toFixed(2)}</td>
                                <td>
                                    <input
                                        type="number"
                                        min="1"
                                        max="30"
                                        value={item.quantita}
                                        onChange={(e) => updateQuantity(item.carrello_id, item.prodotto_id, Number(e.target.value))}
                                    />
                                </td>
                                <td>€{(item.prezzo * item.quantita).toFixed(2)}</td>
                                <td>
                                    <button onClick={() => removeFromCart(item.prodotto_id, item.quantita)}>Rimuovi</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default Cart;