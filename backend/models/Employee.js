const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true, unique: true },
    email: { type: String, required: true, trim: true, unique: true },
    contact: { type: String, required: true },
    department: { type: mongoose.Schema.Types.ObjectId, ref: 'departments', required: true },
    photourl: { type: String, required: true }

}, { timestamps: true });

module.exports = mongoose.model('employees', employeeSchema);