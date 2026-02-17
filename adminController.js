const Complaint = require('../models/Complaint');
const Department = require('../models/Department');

const listComplaints = async (req, res, next) => {
  try {
    const { status, department } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (department) filter.department = department;
    const complaints = await Complaint.find(filter).populate('user department officer').sort({ createdAt: -1 });
    res.json({ complaints });
  } catch (err) {
    next(err);
  }
};

const updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params; // complaintId
    const { status } = req.body;
    if (!['Pending', 'In Progress', 'Resolved', 'Rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }
    const complaint = await Complaint.findOneAndUpdate(
      { complaintId: id },
      { status },
      { new: true }
    ).populate('user department officer');
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.json({ complaint });
  } catch (err) {
    next(err);
  }
};

const assignDepartment = async (req, res, next) => {
  try {
    const { id } = req.params; // complaintId
    const { departmentId } = req.body;
    const dept = await Department.findById(departmentId);
    if (!dept) return res.status(404).json({ error: 'Department not found' });
    const complaint = await Complaint.findOneAndUpdate({ complaintId: id }, { department: dept._id }, { new: true }).populate('user department officer');
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.json({ complaint });
  } catch (err) {
    next(err);
  }
};

const assignOfficer = async (req, res, next) => {
  try {
    const { id } = req.params; // complaintId
    const { officerId } = req.body;
    const complaint = await Complaint.findOneAndUpdate({ complaintId: id }, { officer: officerId }, { new: true }).populate('user department officer');
    if (!complaint) return res.status(404).json({ error: 'Complaint not found' });
    res.json({ complaint });
  } catch (err) {
    next(err);
  }
};

module.exports = { listComplaints, updateStatus, assignDepartment, assignOfficer };
