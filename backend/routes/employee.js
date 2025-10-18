const router = require('express').Router();
const upload = require('../middleware/upload');
const { createEmployee, deleteEmployee, getEmployee, updateEmployee } = require('../controllers/employeeController');
const { createemployee: createemployeevalidator } = require('../validators/employeeValidator');
const fs = require('fs');

router.get('/', getEmployee)

router.post('/', upload.single('photo'), (req, res, next) => {
    const { error } = createemployeevalidator.validate(req.body);
    if (error) {
        if (req.file) fs.unlinkSync(req.file.path);

        return res.status(400).json({ message: error.details[0].message })
    }

    next();
}, createEmployee);

router.put('/:id', upload.single('photo'), (req, res, next) => {
    const { error } = createemployeevalidator.validate(req.body);
    if (error) {
        if (req.file) fs.unlinkSync(req.file.path);

        return res.status(400).json({ message: error.details[0].message })
    }

    next();
}, updateEmployee);

router.delete('/:id', deleteEmployee);



module.exports = router;