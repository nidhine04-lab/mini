import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './components/Login.jsx';
import Dashboard from './components/Dashboard.jsx';
import ProductList from './components/ProductList.jsx';
import ProductForm from './components/ProductForm.jsx';

axios.defaults.baseURL = 'http://localhost:5000/api';

const App = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            setIsLoggedIn(true);
        }
    }, []);

    const handleLogin = (token) => {
        localStorage.setItem('token', token);
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
    };

    return (
        <>
            <nav style={{ padding: '10px', backgroundColor: '#f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontWeight: 'bold' }}>Merchant Dashboard</div>
                {isLoggedIn && (
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <Link to="/products" style={{ textDecoration: 'none', color: 'black' }}>Products</Link>
                        <Link to="/dashboard" style={{ textDecoration: 'none', color: 'black' }}>Dashboard</Link>
                        <button onClick={handleLogout} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'red' }}>Logout</button>
                    </div>
                )}
            </nav>
            <div style={{ padding: '20px' }}>
                <Routes>
                    <Route path="/login" element={<Login onLogin={handleLogin} />} />
                    <Route
                        path="/products"
                        element={isLoggedIn ? <ProductList /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/products/new"
                        element={isLoggedIn ? <ProductForm /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/products/edit/:id"
                        element={isLoggedIn ? <ProductForm /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="/dashboard"
                        element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
                    />
                    <Route
                        path="*"
                        element={isLoggedIn ? <Navigate to="/products" /> : <Navigate to="/login" />}
                    />
                </Routes>
            </div>
        </>
    );
};

export default App;
