const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getAllTeams, getNearbyTeams } = require('../controllers/teamController');

router.get('/all', auth, getAllTeams);
router.get('/nearby', auth, getNearbyTeams);

module.exports = router;
