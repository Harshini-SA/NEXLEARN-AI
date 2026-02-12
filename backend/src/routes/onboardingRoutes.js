const express = require('express');
const onboardingController = require('../controllers/onboardingController');

const router = express.Router();

router.post('/', onboardingController.saveOnboarding);

module.exports = router;
