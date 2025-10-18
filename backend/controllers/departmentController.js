const Department = require('../models/Department')

const createDepartment = async (req, res) => {
    try {
        const { name } = req.body;
        const existing = await Department.findOne({ name });
        if (existing) res.status(400).json({ message: "Department is already exist" });

        const dept = await Department.create({ name });
        res.status(201).json({ response: dept, message: "Department created Successfully" })
    }
    catch (err) {
        console.error(err, "Error while createDepartment")
        res.status(400).json({ message: err })
    }
}


const getDepartments = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 5;
        const skip = (page - 1) * limit;

        const total = await Department.countDocuments();
        const departments = await Department.find().skip(skip).limit(limit).sort({ name: 1 });

        res.status(200).json({
            departments,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        })
    }
    catch (err) {
        console.error(err, "Error while getDepartments")
        res.status(400).json({ message: err })
    }
}



module.exports = { getDepartments, createDepartment }