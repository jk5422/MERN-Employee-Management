const Employee = require('../models/Employee');
const Department = require('../models/Department');
const fs = require('fs');
const path = require('path');

const createEmployee = async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ message: "Photo is required" });

        const { name, email, contact, department } = req.body;

        const existing = await Employee.findOne({ $or: [{ email }, { name }] })
        if (existing) return res.status(400).json({ message: 'Employee Already exist' });

        const dept = await Department.findById(department);
        if (!dept) return res.status(400).json({ message: 'Department Not Found' });

        const emp = await Employee.create({ name, email, contact, department, photourl: `/uploads/${req.file.filename}` });
        res.status(201).json({ response: emp, message: "Employee Created Successfully" })


    } catch (error) {
        console.error(error, "Error while createEmployee")
        res.status(400).json({ message: error })
    }
}

const getEmployee = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;


        const total = await Employee.countDocuments();
        const employees = await Employee.find()
            .populate('department', 'name')
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        res.status(201).json({
            employees,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        });

    } catch (error) {
        console.error(error, "Error while getEmployee")
        res.status(400).json({ message: error })
    }
}

const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, contact, department } = req.body;
        const emp = await Employee.findById(id);
        if (!emp) return res.status(400).json({ message: 'Employee not Found' });

        if (req.file) {
            const oldpath = path.join(__dirname, '..', emp.photourl)
            if (fs.existsSync(oldpath)) fs.unlinkSync(oldpath)
            emp.photourl = `/uploads/${req.file.filename}`
        }

        emp.name = name;
        emp.email = email;
        emp.contact = contact;
        emp.department = department;

        await emp.save();
        await emp.populate('departments', 'name');

        res.status(201).json({ message: "Employee update successfully", employee: emp })


    } catch (error) {
        console.error(error, "Error while updateEmployee")
        res.status(400).json({ message: error })
    }
}

const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const emp = await Employee.findById(id);
        if (!emp) return res.status(400).json({ message: 'Employee not Found' });

        // const oldPath = path.join(__dirname, '..', emp.photourl);
        // if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        await emp.deleteOne();
        res.status(204).json({ message: 'Employee deleted' });
    } catch (error) {
        console.error(error, "Error while deleteEmployee")
        res.status(400).json({ message: error })
    }
}

module.exports = { createEmployee, getEmployee, updateEmployee, deleteEmployee }