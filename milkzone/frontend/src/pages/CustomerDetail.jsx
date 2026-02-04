import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Calendar, Sun, Moon, Check, X } from 'lucide-react';

const API_URL = '/api';

function CustomerDetail() {
    const { areaName, customerName } = useParams();
    const [entries, setEntries] = useState([]);
    const [month, setMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM
    const [showEntryForm, setShowEntryForm] = useState(false);
    const [entryData, setEntryData] = useState({
        date: new Date().toISOString().slice(0, 10),
        timeSlot: 'MORNING',
        milkType: 'COW',
        rate: 60,
        litre: 1,
        milkStatus: 'GIVEN',
        paymentStatus: 'UNPAID'
    });

    useEffect(() => {
        fetchEntries();
    }, [customerName, areaName, month]);

    const fetchEntries = async () => {
        try {
            const res = await axios.get(`${API_URL}/entries`, {
                params: { customerName, areaName, month }
            });
            setEntries(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddEntry = async (e) => {
        e.preventDefault();
        try {
            await axios.post(`${API_URL}/entries`, {
                ...entryData,
                area: areaName,
                customer: customerName
            });
            setShowEntryForm(false);
            fetchEntries();
        } catch (err) {
            alert('Error adding entry: ' + (err.response?.data?.message || err.message));
        }
    };

    const togglePayment = async (id, currentStatus) => {
        try {
            const nextStatus = currentStatus === 'PAID' ? 'UNPAID' : 'PAID';
            await axios.patch(`${API_URL}/entries/payment`, { entryId: id, paymentStatus: nextStatus });
            fetchEntries();
        } catch (err) {
            alert('Error updating payment');
        }
    };

    const totalAmount = entries.reduce((acc, curr) => acc + curr.amount, 0);
    const paidAmount = entries.filter(e => e.paymentStatus === 'PAID').reduce((acc, curr) => acc + curr.amount, 0);
    const pendingAmount = totalAmount - paidAmount;

    return (
        <div>
            <Link to={`/area/${areaName}`} style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', textDecoration: 'none' }}>
                <ArrowLeft size={16} /> Back to {areaName}
            </Link>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div>
                    <h2>{customerName}</h2>
                    <p style={{ color: 'var(--text-muted)' }}>{areaName}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <input
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        style={{ width: 'auto', marginBottom: '0.5rem' }}
                    />
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        <div className="glass-card" style={{ padding: '0.5rem 1rem' }}>
                            <small style={{ color: 'var(--text-muted)' }}>Total</small>
                            <div style={{ fontWeight: 'bold' }}>₹{totalAmount}</div>
                        </div>
                        <div className="glass-card" style={{ padding: '0.5rem 1rem', borderColor: 'var(--danger)' }}>
                            <small style={{ color: 'var(--danger)' }}>Pending</small>
                            <div style={{ fontWeight: 'bold', color: 'var(--danger)' }}>₹{pendingAmount}</div>
                        </div>
                    </div>
                </div>
            </div>

            <button className="btn btn-primary" style={{ marginBottom: '2rem' }} onClick={() => setShowEntryForm(!showEntryForm)}>
                {showEntryForm ? 'Cancel' : 'Add Daily Entry'}
            </button>

            {showEntryForm && (
                <form className="glass-card" style={{ marginBottom: '2rem' }} onSubmit={handleAddEntry}>
                    <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                        <label>Date
                            <input type="date" value={entryData.date} onChange={e => setEntryData({ ...entryData, date: e.target.value })} required />
                        </label>
                        <label>Slot
                            <select value={entryData.timeSlot} onChange={e => setEntryData({ ...entryData, timeSlot: e.target.value })}>
                                <option value="MORNING">Morning (Subah)</option>
                                <option value="EVENING">Evening (Shaam)</option>
                            </select>
                        </label>
                        <label>Milk Type
                            <select value={entryData.milkType} onChange={e => setEntryData({ ...entryData, milkType: e.target.value })}>
                                <option value="COW">Cow</option>
                                <option value="BHAINS">Bhains</option>
                            </select>
                        </label>
                        <label>Status
                            <select value={entryData.milkStatus} onChange={e => setEntryData({ ...entryData, milkStatus: e.target.value })}>
                                <option value="GIVEN">Gaya</option>
                                <option value="NO_MILK">Nahi Gaya (No Milk)</option>
                            </select>
                        </label>
                    </div>

                    {entryData.milkStatus === 'GIVEN' && (
                        <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
                            <label>Rate (₹)
                                <input type="number" value={entryData.rate} onChange={e => setEntryData({ ...entryData, rate: parseFloat(e.target.value) })} />
                            </label>
                            <label>Litre
                                <input type="number" step="0.5" value={entryData.litre} onChange={e => setEntryData({ ...entryData, litre: parseFloat(e.target.value) })} />
                            </label>
                        </div>
                    )}

                    <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        {entryData.milkStatus === 'GIVEN' && (
                            <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                                Total: ₹{entryData.rate * entryData.litre}
                            </div>
                        )}
                        <button type="submit" className="btn btn-primary">Save Entry</button>
                    </div>
                </form>
            )}

            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: 'rgba(255,255,255,0.05)' }}>
                        <tr>
                            <th style={{ padding: '1rem' }}>Date</th>
                            <th style={{ padding: '1rem' }}>Slot</th>
                            <th style={{ padding: '1rem' }}>Type</th>
                            <th style={{ padding: '1rem' }}>Qty</th>
                            <th style={{ padding: '1rem' }}>Amount</th>
                            <th style={{ padding: '1rem' }}>Pay</th>
                        </tr>
                    </thead>
                    <tbody>
                        {entries.length === 0 ? (
                            <tr><td colSpan="6" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No entries for this month</td></tr>
                        ) : entries.map(entry => (
                            <tr key={entry._id} style={{ borderTop: '1px solid var(--border)' }}>
                                <td style={{ padding: '1rem' }}>{entry.date}</td>
                                <td style={{ padding: '1rem' }}>
                                    {entry.timeSlot === 'MORNING' ? <Sun size={16} color="#f59e0b" /> : <Moon size={16} color="#6366f1" />}
                                </td>
                                <td style={{ padding: '1rem' }}>{entry.milkType}</td>
                                <td style={{ padding: '1rem' }}>{entry.litre} L</td>
                                <td style={{ padding: '1rem' }}>₹{entry.amount}</td>
                                <td style={{ padding: '1rem' }}>
                                    <button
                                        onClick={() => togglePayment(entry._id, entry.paymentStatus)}
                                        className={`status-badge ${entry.paymentStatus === 'PAID' ? 'status-paid' : 'status-unpaid'}`}
                                        style={{ border: 'none', cursor: 'pointer' }}
                                    >
                                        {entry.paymentStatus}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default CustomerDetail;
