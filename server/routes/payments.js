const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');

router.get('/', paymentController.getAllPayments);
router.put('/:id', paymentController.updatePaymentStatus);

module.exports = router;
