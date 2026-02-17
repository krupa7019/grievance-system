const express = require('express');
const router = express.Router();
const { listComplaints, updateStatus, assignDepartment, assignOfficer } = require('../controllers/adminController');
const { auth, authorize } = require('../middleware/auth');

router.use(auth, authorize('Admin'));

router.get('/complaints', listComplaints);
router.patch('/complaints/:id/status', updateStatus);
router.patch('/complaints/:id/department', assignDepartment);
router.patch('/complaints/:id/officer', assignOfficer);

module.exports = router;
