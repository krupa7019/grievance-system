const Complaint = require('../models/Complaint');

const generateComplaintId = async () => {
  const year = new Date().getFullYear();
  const count = (await Complaint.countDocuments({})) + 1;
  const seq = String(count).padStart(3, '0');
  return `GRV${year}${seq}`;
};

module.exports = generateComplaintId;
