import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { IndianRupee, Droplet, PieChart } from 'lucide-react';

const API_URL = '/api';

function Reports() {
    const [data, setData] = useState([]);
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchReports();
    }, [month]);

    const fetchReports = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${API_URL}/reports`, { params: { month } });
            setData(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const totals = data.reduce((acc, current) => {
        acc.totalAmount += current.amount;
        acc.totalLitre += current.litre;
        if (current.milkType === 'COW') acc.cowLitre += current.litre;
        if (current.milkType === 'BHAINS') acc.bhainsLitre += current.litre;
        if (current.paymentStatus === 'UNPAID') acc.pendingAmount += current.amount;
        return acc;
    }, { totalAmount: 0, totalLitre: 0, cowLitre: 0, bhainsLitre: 0, pendingAmount: 0 });

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Monthly Reports</h2>
                <input
                    type="month"
                    value={month}
                    onChange={(e) => setMonth(e.target.value)}
                    style={{ width: 'auto' }}
                />
            </div>

            <div className="grid">
                <div className="glass-card" style={{ borderLeft: '4px solid var(--primary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <IndianRupee size={20} color="var(--primary)" />
                        <span style={{ color: 'var(--text-muted)' }}>Total Revenue</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹{totals.totalAmount.toLocaleString()}</div>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--danger)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <IndianRupee size={20} color="var(--danger)" />
                        <span style={{ color: 'var(--text-muted)' }}>Pending Payments</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--danger)' }}>₹{totals.pendingAmount.toLocaleString()}</div>
                </div>

                <div className="glass-card" style={{ borderLeft: '4px solid var(--secondary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <Droplet size={20} color="var(--secondary)" />
                        <span style={{ color: 'var(--text-muted)' }}>Total Milk</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{totals.totalLitre.toFixed(1)} L</div>
                </div>
            </div>

            <div className="glass-card" style={{ marginTop: '2rem' }}>
                <h3>Milk Breakdown</h3>
                <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
                    <div>
                        <div style={{ color: 'var(--text-muted)' }}>Cow Milk</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{totals.cowLitre.toFixed(1)} L</div>
                    </div>
                    <div>
                        <div style={{ color: 'var(--text-muted)' }}>Bhains Milk</div>
                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>{totals.bhainsLitre.toFixed(1)} L</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Reports;
