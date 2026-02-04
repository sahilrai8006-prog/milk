import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { Plus, User, ArrowLeft } from 'lucide-react';

const API_URL = '/api';

function AreaDetail() {
    const { areaName } = useParams();
    const [customers, setCustomers] = useState([]);
    const [showAdd, setShowAdd] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        customerType: 'REGULAR',
        milkType: 'COW'
    });

    useEffect(() => {
        fetchCustomers();
    }, [areaName]);

    const fetchCustomers = async () => {
        try {
            const res = await axios.get(`${API_URL}/customers/${areaName}`);
            setCustomers(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddCustomer = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/customers`, { ...formData, area: areaName });
            setFormData({ name: '', customerType: 'REGULAR', milkType: 'COW' });
            setShowAdd(false);
            fetchCustomers();
        } catch (err) {
            alert('Error adding customer');
        }
    };

    return (
        <div>
            <Link to="/" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', textDecoration: 'none' }}>
                <ArrowLeft size={16} /> Back to Areas
            </Link>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Customers in {areaName}</h2>
                <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
                    <Plus size={20} /> Add Customer
                </button>
            </div>

            {showAdd && (
                <form className="glass-card" style={{ marginBottom: '2rem' }} onSubmit={handleAddCustomer}>
                    <h3>Add New Customer</h3>
                    <input
                        type="text"
                        placeholder="Name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                    />
                    <select value={formData.customerType} onChange={(e) => setFormData({ ...formData, customerType: e.target.value })}>
                        <option value="REGULAR">Regular (Monthly)</option>
                        <option value="TEMPORARY">Temporary (Udhaar)</option>
                    </select>
                    <select value={formData.milkType} onChange={(e) => setFormData({ ...formData, milkType: e.target.value })}>
                        <option value="COW">Cow</option>
                        <option value="BHAINS">Bhains</option>
                    </select>
                    <button type="submit" className="btn btn-primary">Save Customer</button>
                </form>
            )}

            <div className="grid">
                {customers.map(customer => (
                    <Link to={`/area/${areaName}/customer/${customer.name}`} key={customer._id} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <div className="glass-card">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ padding: '0.75rem', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)' }}>
                                    <User color="var(--primary)" />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.25rem' }}>{customer.name}</h3>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                                        <span className={`status-badge ${customer.customerType === 'REGULAR' ? 'status-morning' : 'status-evening'}`}>
                                            {customer.customerType}
                                        </span>
                                        <span className="status-badge" style={{ background: 'rgba(255,255,255,0.1)' }}>
                                            {customer.milkType}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default AreaDetail;
