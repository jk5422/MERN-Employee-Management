const joi = require('joi');

const createemployee = joi.object({
    name: joi.string().trim().min(2).max(100).required(),
    email: joi.string().email().required(),
    contact: joi.string().pattern(/^[0-9+\-()\s]{6,20}$/).required(),
    department: joi.string().required()
});

module.exports = { createemployee }