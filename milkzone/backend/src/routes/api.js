const express = require('express');
const router = express.Router();
const milkController = require('../controllers/milkController');

// --- SPEC CONTRACT APIs ---
router.post('/entry', milkController.addEntry);
router.get('/summary/:area', milkController.getSummary);
router.get('/customer/:area/:customer', milkController.getCustomerLedger);
router.post('/payment', milkController.clearPayment);

// --- DASHBOARD/HELPER APIs ---
router.get('/areas', milkController.getAreas);
router.post('/areas', milkController.addArea);
router.get('/customers/:areaName', milkController.getCustomersByArea);
router.post('/customers', milkController.addCustomer);

module.exports = router;
