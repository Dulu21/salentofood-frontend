import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import Register from './pages/Register';
import Login from './pages/Login';
import ProductList from './pages/ProductList';
import NavBar from './components/NavBar';
import ProductDetails from './pages/ProductDetails';
import Dashboard from './pages/administration/Dashboard';
import ManageProducts from './pages/administration/ManageProducts';
import ManageOrders from './pages/administration/ManageOrders';
import ManageUsers from './pages/administration/ManageUsers';
import Footer from './components/Footer';
import Cart from './pages/Cart';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';

const PrivateRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    return token ? children : <Navigate to="/login" />;
};

function App() {
    const [username, setUsername] = useState('');
    const [venditore, setVenditore] = useState(0); // Stato per venditore

    return (
        <BrowserRouter calssname= "body">
            <Main username={username} setUsername={setUsername} venditore={venditore} setVenditore={setVenditore} />
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/cart' element={<PrivateRoute><Cart /></PrivateRoute>} />
                <Route path='/' element={<Home />} />
                <Route path='/products/:category' element={<ProductList />} />
                <Route path='/product/:productId' element={<ProductDetails />} />
                <Route path='/dashboard' element={<PrivateRoute><Dashboard /></PrivateRoute>} />
                <Route path='/manage-products' element={<PrivateRoute><ManageProducts /></PrivateRoute>} />
                <Route path='/manage-orders' element={<PrivateRoute><ManageOrders /></PrivateRoute>} />
                <Route path='/manage-users' element={<PrivateRoute><ManageUsers /></PrivateRoute>} />
            </Routes>
            <Footer />
        </BrowserRouter>
    );
}

// Componente Main
function Main({ username, setUsername, venditore, setVenditore }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUsername('');
        navigate("/login");
    };

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                setUsername('');
                return; // Non navigare a login se non c'è token
            }

            try {
                const response = await fetch("http://localhost:5000/api/protected-data", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.ok) {
                    const result = await response.json();
                    console.log("Risultato API:", result); // Stampa la risposta
                    setUsername(result.name);
                    setVenditore(result.venditore);
                }
                 else {
                    handleLogout();
                }
            } catch (error) {
                handleLogout();
            }
        };

        fetchData();
    }, [navigate, setUsername, setVenditore]); 

    return (
        <>
            <NavBar username={username} onLogout={handleLogout} venditore={venditore} /> {}
        </>
    );
}

export default App;
