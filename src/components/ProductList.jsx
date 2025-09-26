import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('/products', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        try {
            const token = localStorage.getItem('token');
            await axios.delete(`/products/${id}`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            setProducts(products.filter(p => p.id !== id));
        } catch (err) {
            console.error(err);
        }
    };

    if (loading) return <p>Loading products...</p>;

    return (
        <div>
            <h2 style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                My Products
                <Link to="/products/new" style={{ textDecoration: 'none', padding: '8px 12px', backgroundColor: '#28a745', color: 'white', borderRadius: '5px' }}>Add New Product</Link>
            </h2>
            <ul style={{ listStyleType: 'none', padding: 0 }}>
                {products.length > 0 ? (
                    products.map(product => (
                        <li key={product.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #eee' }}>
                            <span>{product.name} - ${product.price} ({product.stock} in stock)</span>
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <Link to={`/products/edit/${product.id}`} style={{ textDecoration: 'none', color: '#007bff' }}>Edit</Link>
                                <button onClick={() => handleDelete(product.id)} style={{ border: 'none', background: 'none', cursor: 'pointer', color: 'red' }}>Delete</button>
                            </div>
                        </li>
                    ))
                ) : (
                    <p>No products added yet. Click "Add New Product" to get started!</p>
                )}
            </ul>
        </div>
    );
};

export default ProductList;