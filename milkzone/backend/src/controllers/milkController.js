const Area = require('../models/Area');
const Customer = require('../models/Customer');
const Entry = require('../models/Entry');

// Area Controllers
// Area Summary: GET /api/summary/:area
exports.getSummary = async (req, res) => {
    try {
        const { area } = req.params;
        const customers = await Customer.countDocuments({ area });
        const entries = await Entry.find({ area });

        const totalMilk = entries.reduce((acc, curr) => acc + curr.litre, 0);
        const totalAmount = entries.reduce((acc, curr) => acc + curr.amount, 0);

        res.json({
            area,
            totalCustomers: customers,
            totalMilk,
            totalAmount
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Customer Ledger: GET /api/customer/:area/:customer
exports.getCustomerLedger = async (req, res) => {
    try {
        const { area, customer } = req.params;
        const entries = await Entry.find({ area, customer }).sort({ date: 1, timeSlot: 1 });

        // Calculate totals
        const totalAmount = entries.reduce((acc, curr) => acc + curr.amount, 0);
        const unpaidAmount = entries.filter(e => e.paymentStatus === 'UNPAID')
            .reduce((acc, curr) => acc + curr.amount, 0);

        res.json({
            area,
            customer,
            entries,
            totalAmount,
            unpaidAmount
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Clear Payment: POST /api/payment
exports.clearPayment = async (req, res) => {
    try {
        const { area, customer } = req.body;

        // Update all UNPAID entries for this customer to PAID
        const result = await Entry.updateMany(
            { area, customer, paymentStatus: 'UNPAID' },
            { $set: { paymentStatus: 'PAID' } }
        );

        res.json({
            message: 'Payment Cleared',
            updatedCount: result.modifiedCount
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Add Entry: POST /api/entry
exports.addEntry = async (req, res) => {
    try {
        const { date, area, customer, timeSlot, milkType, rate, litre, milkStatus, paymentStatus } = req.body;

        let finalLitre = litre;
        let finalAmount = rate * litre;

        if (milkStatus === 'NO_MILK') {
            finalLitre = 0;
            finalAmount = 0;
        }

        const newEntry = new Entry({
            date,
            area,
            customer,
            timeSlot,
            milkType,
            rate,
            litre: finalLitre,
            amount: finalAmount,
            milkStatus,
            paymentStatus: paymentStatus || 'UNPAID'
        });

        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Keep existing helpers if needed, but above are the CORE spec methods.
// Re-exporting helpers if they were used by frontend dashboard (Area list)
exports.getAreas = async (req, res) => {
    try {
        const areas = await Area.find();
        res.json(areas);
    } catch (err) { res.status(500).json({ message: err.message }); }
};

exports.addArea = async (req, res) => {
    try {
        const newArea = new Area({ name: req.body.name });
        await newArea.save();
        res.status(201).json(newArea);
    } catch (err) { res.status(400).json({ message: err.message }); }
};

exports.addCustomer = async (req, res) => {
    try {
        const newCustomer = new Customer(req.body);
        await newCustomer.save();
        res.status(201).json(newCustomer);
    } catch (err) { res.status(400).json({ message: err.message }); }
};

