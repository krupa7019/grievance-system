const Complaint = require('../models/Complaint');
const generateComplaintId = require('../utils/generateComplaintId');

const createComplaint = async (req, res, next) => {
  try {
    const { title, description, department } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });
    
    const complaintId = await generateComplaintId();
    const attachments = (req.files || []).map((f) => ({ filename: f.filename, path: f.path, mimetype: f.mimetype }));
    
    const complaintData = {
      complaintId,
      title,
      description,
      user: req.user._id,
      attachments,
    };
    
    // Only add department if it's provided and valid
    if (department && department.trim()) {
      complaintData.department = department;
    }
    
    const complaint = await Complaint.create(complaintData);
    res.status(201).json({ complaint });
  } catch (err) {
    next(err);
  }
};

const getComplaintById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const complaint = await Complaint.findOne({ complaintId: id }).populate('user department officer remarks.by');
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.json({ complaint });
  } catch (err) {
    next(err);
  }
};

const userComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ user: req.user._id }).populate('department officer');
    res.json({ complaints });
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params; // complaintId
    const { status } = req.body;
    if (!['Pending', 'In Progress', 'Resolved', 'Rejected'].includes(status)) return res.status(400).json({ error: 'Invalid status' });
    const complaint = await Complaint.findOneAndUpdate({ complaintId: id }, { status }, { new: true });
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.json({ complaint });
  } catch (err) {
    next(err);
  }
};

const addRemark = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'Remark text required' });
    const complaint = await Complaint.findOne({ complaintId: id });
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    complaint.remarks.push({ by: req.user._id, text });
    await complaint.save();
    res.json({ complaint });
  } catch (err) {
    next(err);
  }
};

module.exports = { createComplaint, getComplaintById, userComplaints, updateStatus, addRemark };
