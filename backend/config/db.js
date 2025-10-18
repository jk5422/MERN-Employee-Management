const mongoose = require('mongoose');

async function connectDB() {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_emp';
        await mongoose.connect(uri);
        console.log("MongoDb Connected Successfully")
    }
    catch (err) {
        console.error(err, "while connecting mongodb getting error");
        process.exit(1)
    }
}

module.exports = { connectDB }