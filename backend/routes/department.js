const router = require('express').Router();
const { createDepartment, getDepartments } = require('../controllers/departmentController')
const { createDepartment: createDepartmentValidator } = require('../validators/departmentValidator')

router.get('/', getDepartments);
router.post('/', (req, res, next) => {
    const { error } = createDepartmentValidator.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message })

    next();
}, createDepartment);


module.exports = router;