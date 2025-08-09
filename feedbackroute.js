const express = require('express');
const { createFeedback, getFeedbacks } = require("../controllers/FeedbackController");
const router = express.Router();

router.post('/', createFeedback);
router.get('/', getFeedbacks);

module.exports = router;
