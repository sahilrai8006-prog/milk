const mongoose = require('mongoose');

const EntrySchema = new mongoose.Schema({
    date: { type: String, required: true }, // YYYY-MM-DD
    area: { type: String, required: true },
    customer: { type: String, required: true },
    timeSlot: { type: String, enum: ['MORNING', 'EVENING'], required: true },
    milkType: { type: String, enum: ['COW', 'BHAINS'], required: true },
    rate: { type: Number, required: true },
    litre: { type: Number, required: true },
    amount: { type: Number, required: true },
    milkStatus: { type: String, enum: ['GIVEN', 'NO_MILK'], default: 'GIVEN' },
    paymentStatus: { type: String, enum: ['PAID', 'UNPAID'], default: 'UNPAID' }
});

// amount = rate * litre is enforced in the controller
// Uniqueness: (area + customer + date + timeSlot) only one entry
EntrySchema.index({ area: 1, customer: 1, date: 1, timeSlot: 1 }, { unique: true });

module.exports = mongoose.model('Entry', EntrySchema);
