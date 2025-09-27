import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const Dashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                const res = await axios.get('/stats', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                setStats(res.data);
            } catch (err) {
                setError('Failed to fetch dashboard data.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <p>Loading dashboard...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (!stats) return <p>No data to display. Please add some products first.</p>;

    const chartData = {
        labels: Object.keys(stats.productsPerCategory),
        datasets: [
            {
                label: '# of Products',
                data: Object.values(stats.productsPerCategory),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.5)',
                    'rgba(54, 162, 235, 0.5)',
                    'rgba(255, 206, 86, 0.5)',
                    'rgba(75, 192, 192, 0.5)',
                    'rgba(153, 102, 255, 0.5)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    return (
        <div>
            <h2>Dashboard</h2>
            <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div style={{ padding: '20px', margin: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
                    <h3>Total Products</h3>
                    <p style={{ fontSize: '2em', fontWeight: 'bold' }}>{stats.totalProducts}</p>
                </div>
                <div style={{ padding: '20px', margin: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
                    <h3>Total Inventory Value</h3>
                    <p style={{ fontSize: '2em', fontWeight: 'bold' }}>${stats.totalInventoryValue.toFixed(2)}</p>
                </div>
                <div style={{ padding: '20px', margin: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
                    <h3>Number of Categories</h3>
                    <p style={{ fontSize: '2em', fontWeight: 'bold' }}>{stats.numberOfCategories}</p>
                </div>
            </div>
            {Object.keys(stats.productsPerCategory).length > 0 && (
                <div style={{ width: '400px', margin: '40px auto' }}>
                    <h3>Products per Category</h3>
                    <Pie data={chartData} />
                </div>
                
            )}
        </div>
    );
};

export default Dashboard;