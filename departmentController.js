const Department = require('../models/Department');

const createDepartment = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' });
    const existing = await Department.findOne({ name });
    if (existing) return res.status(400).json({ error: 'Department exists' });
    const dept = await Department.create({ name, description });
    res.status(201).json({ department: dept });
  } catch (err) {
    next(err);
  }
};

const addOfficer = async (req, res, next) => {
  try {
    const { departmentId } = req.params;
    const { officerId } = req.body;
    const dept = await Department.findById(departmentId);
    if (!dept) return res.status(404).json({ error: 'Department not found' });
    if (!dept.officers.includes(officerId)) dept.officers.push(officerId);
    await dept.save();
    res.json({ department: dept });
  } catch (err) {
    next(err);
  }
};

const listDepartments = async (req, res, next) => {
  try {
    const depts = await Department.find().populate('officers', '-password');
    res.json({ departments: depts });
  } catch (err) {
    next(err);
  }
};

module.exports = { createDepartment, addOfficer, listDepartments };
