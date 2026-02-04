const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    area: { type: String, required: true },
    customerType: { type: String, enum: ['REGULAR', 'TEMPORARY'], default: 'REGULAR' },
    milkType: { type: String, enum: ['COW', 'BHAINS'], default: 'COW' }
});

// Compound index to ensure customer name is unique within an area
CustomerSchema.index({ name: 1, area: 1 }, { unique: true });

module.exports = mongoose.model('Customer', CustomerSchema);
