const express = require('express');
const router = express.Router();
const { createComplaint, getComplaintById, userComplaints, updateStatus, addRemark } = require('../controllers/complaintController');
const { auth, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', auth, upload.array('attachments'), createComplaint);
router.get('/my', auth, userComplaints);
router.get('/:id', auth, getComplaintById);
router.patch('/:id/status', auth, authorize('Admin','Officer'), updateStatus);
router.post('/:id/remarks', auth, addRemark);

module.exports = router;
