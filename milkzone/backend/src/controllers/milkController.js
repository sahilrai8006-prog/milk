const Area = require('../models/Area');
const Customer = require('../models/Customer');
const Entry = require('../models/Entry');

// Area Controllers
exports.getAreas = async (req, res) => {
    try {
        const areas = await Area.find();
        // Get totals for each area
        const areasWithTotals = await Promise.all(areas.map(async (area) => {
            const customers = await Customer.countDocuments({ area: area.name });
            const entries = await Entry.find({ area: area.name });
            const totalMilk = entries.reduce((acc, curr) => acc + curr.litre, 0);
            const totalAmount = entries.reduce((acc, curr) => acc + curr.amount, 0);
            return {
                ...area.toObject(),
                customerCount: customers,
                totalMilk,
                totalAmount
            };
        }));
        res.json(areasWithTotals);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addArea = async (req, res) => {
    try {
        const newArea = new Area({ name: req.body.name });
        await newArea.save();
        res.status(201).json(newArea);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Customer Controllers
exports.getCustomersByArea = async (req, res) => {
    try {
        const customers = await Customer.find({ area: req.params.areaName });
        res.json(customers);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.addCustomer = async (req, res) => {
    try {
        const newCustomer = new Customer(req.body);
        await newCustomer.save();
        res.status(201).json(newCustomer);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Entry Controllers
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
            paymentStatus
        });

        await newEntry.save();
        res.status(201).json(newEntry);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.getEntriesByCustomer = async (req, res) => {
    try {
        const { customerName, areaName, month } = req.query; // month as YYYY-MM
        const query = { customer: customerName, area: areaName };
        if (month) {
            query.date = { $regex: new RegExp(`^${month}`) };
        }
        const entries = await Entry.find(query).sort({ date: 1, timeSlot: 1 });
        res.json(entries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updatePaymentStatus = async (req, res) => {
    try {
        const { entryId, paymentStatus } = req.body;
        const entry = await Entry.findByIdAndUpdate(entryId, { paymentStatus }, { new: true });
        res.json(entry);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Reporting
exports.getReports = async (req, res) => {
    try {
        const { type, area, month } = req.query;
        let query = {};
        if (area) query.area = area;
        if (month) query.date = { $regex: new RegExp(`^${month}`) };

        const entries = await Entry.find(query);

        // Process reporting logic based on type
        // ...
        res.json(entries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
