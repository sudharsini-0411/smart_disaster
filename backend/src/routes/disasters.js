const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { reportDisaster, getAllDisasters, updateDisasterStatus, assignTeam } = require('../controllers/disasterController');

router.post('/report', auth, reportDisaster);
router.get('/all', auth, getAllDisasters);
router.patch('/:id/status', auth, updateDisasterStatus);
router.post('/assign-team', auth, assignTeam);

module.exports = router;
