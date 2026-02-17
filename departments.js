const express = require('express');
const router = express.Router();
const { createDepartment, addOfficer, listDepartments } = require('../controllers/departmentController');
const { auth, authorize } = require('../middleware/auth');

router.post('/', auth, authorize('Admin'), createDepartment);
router.post('/:departmentId/officers', auth, authorize('Admin'), addOfficer);
router.get('/', auth, listDepartments);

module.exports = router;
