import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const ProductForm = () => {
    const [product, setProduct] = useState({ name: '', price: '', category: '', stock: '' });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    useEffect(() => {
        if (isEditing) {
            setLoading(true);
            const fetchProduct = async () => {
                try {
                    const token = localStorage.getItem('token');
                    const res = await axios.get('/products', {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    const existingProduct = res.data.find(p => p.id === parseInt(id));
                    if (existingProduct) {
                        setProduct(existingProduct);
                    } else {
                        setError('Product not found.');
                    }
                } catch (err) {
                    setError('Failed to fetch product data.');
                } finally {
                    setLoading(false);
                }
            };
            fetchProduct();
        }
    }, [id, isEditing]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const token = localStorage.getItem('token');
            const dataToSend = {
                ...product,
                price: parseFloat(product.price),
                stock: parseInt(product.stock),
            };

            if (isEditing) {
                await axios.put(`/products/${id}`, dataToSend, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            } else {
                await axios.post('/products', dataToSend, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            }
            navigate('/products');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save product.');
        }
    };

    if (loading) return <p>Loading form...</p>;
    if (error && isEditing) return <p style={{ color: 'red' }}>{error}</p>;

    return (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', margin: 'auto', padding: '20px', border: '1px solid #ccc', borderRadius: '5px' }}>
            <h2>{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <input name="name" value={product.name} onChange={handleChange} placeholder="Name" required style={{ padding: '8px' }} />
            <input name="price" value={product.price} onChange={handleChange} type="number" step="0.01" placeholder="Price" required style={{ padding: '8px' }} />
            <input name="category" value={product.category} onChange={handleChange} placeholder="Category" required style={{ padding: '8px' }} />
            <input name="stock" value={product.stock} onChange={handleChange} type="number" placeholder="Stock Quantity" required style={{ padding: '8px' }} />
            <button type="submit" style={{ padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>{isEditing ? 'Update Product' : 'Add Product'}</button>
            <button type="button" onClick={() => navigate('/products')} style={{ padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Cancel</button>
        </form>
    );
};

export default ProductForm;