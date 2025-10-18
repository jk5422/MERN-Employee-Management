const joi = require('joi');

const createDepartment = joi.object({
    name: joi.string().trim().min(2).max(50).required()
})

module.exports = { createDepartment }