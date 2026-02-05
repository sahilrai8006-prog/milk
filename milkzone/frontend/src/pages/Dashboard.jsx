import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Plus, Users, Droplets, IndianRupee } from 'lucide-react';

const API_URL = '/api';

function Dashboard() {
    const [areas, setAreas] = useState([]);
    const [newAreaName, setNewAreaName] = useState('');
    const [showAdd, setShowAdd] = useState(false);

    useEffect(() => {
        fetchAreas();
    }, []);

    const fetchAreas = async () => {
        try {
            const res = await axios.get(`${API_URL}/areas`);
            setAreas(Array.isArray(res.data) ? res.data : []);
        } catch (err) {
            console.error(err);
            setAreas([]);
        }
    };

    const handleAddArea = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/areas`, { name: newAreaName });
            setNewAreaName('');
            setShowAdd(false);
            fetchAreas();
        } catch (err) {
            alert('Error adding area: ' + err.response?.data?.message || err.message);
        }
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>All Areas</h2>
                <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
                    <Plus size={20} /> Add Area
                </button>
            </div>

            {showAdd && (
                <form className="glass-card" style={{ marginBottom: '2rem' }} onSubmit={handleAddArea}>
                    <h3>Add New Area</h3>
                    <input
                        type="text"
                        placeholder="Area Name (e.g. Subhash Nagar)"
                        value={newAreaName}
                        onChange={(e) => setNewAreaName(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn btn-primary">Create Area</button>
                </form>
            )}

            <div className="grid">
                {areas.length === 0 && <p>No areas found</p>}
                {areas.map(area => (
                    <Link to={`/area/${area.name}`} key={area._id} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className="glass-card">
                            <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>{area.name}</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Users size={16} color="var(--text-muted)" />
                                    <span>{area.customerCount} Customers</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Droplets size={16} color="var(--text-muted)" />
                                    <span>{area.totalMilk} L</span>
                                </div>
                            </div>
                            <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', fontWeight: 'bold' }}>
                                <IndianRupee size={16} />
                                <span >{area.totalAmount.toLocaleString()}</span>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
