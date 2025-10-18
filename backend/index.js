require('dotenv')?.config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB } = require('./config/db')
const helmet = require('helmet');
const morgan = require('morgan');

const departmentRoutes = require('./routes/department')
const employeeRoutes = require('./routes/employee')

const app = express();
connectDB();

app.use(cors({ origin: '*' }));

app.use(express.json());
app.use(helmet());
app.use(morgan('dev'));

app.use('/uploads', express.static(path.join(__dirname, 'uploads'), {
    setHeaders: (res, path, stat) => {
        res.set('Cross-Origin-Resource-Policy', 'cross-origin');
    }
}));


app.use('/api/departments', departmentRoutes);
app.use('/api/employees', employeeRoutes);

const port = process.env.PORT || 5000;

app.listen(port, () => {
    console.log('server started on port', port);
})