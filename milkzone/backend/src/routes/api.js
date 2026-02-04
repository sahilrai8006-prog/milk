const express = require('express');
const router = express.Router();
const milkController = require('../controllers/milkController');

// Areas
router.get('/areas', milkController.getAreas);
router.post('/areas', milkController.addArea);

// Customers
router.get('/customers/:areaName', milkController.getCustomersByArea);
router.post('/customers', milkController.addCustomer);

// Entries
router.post('/entries', milkController.addEntry);
router.get('/entries', milkController.getEntriesByCustomer);
router.patch('/entries/payment', milkController.updatePaymentStatus);

// Reports
router.get('/reports', milkController.getReports);

module.exports = router;
