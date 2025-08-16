const express = require("express");
const cors = require('cors');
const connectDB = require('../db/database.js');
// const companyRoute = require('./routes/company');
// const formFieldsRoute = require('./routes/onboarding.js');
// const employeRoutes = require('./routes/employe.js');
// const templateRoutes = require('./routes/templateRoutes');
// const adminDashboardRoutes = require('./routes/admin.js')
// const cookieParser = require('cookie-parser');
// const { sendEmailOTP, verifyEmailOTP } = require("../helpers/otpHelper.js");

const app = express();
app.use(express.json());
app.use(cors({
    origin: '*', // Allow requests from any origin
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Allow specific HTTP methods
    allowedHeaders: ['Content-Type', 'Authorization', 'Access-Control-Allow-Origin'], // Allow specific headers
}));


// MongoDB connection 
connectDB();

// Routes Defination
// app.use('/company', companyRoute);
// app.use('/onboarding', formFieldsRoute);
// app.use('/employee', employeRoutes);
// app.use('/template', templateRoutes);
// // adminDashboard route
// app. use ('/adminDashboard', adminDashboardRoutes)

const port = process.env.PORT || 8000;

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

app.get('/', (req, res) => {
    res.send('Welcome to the Eylx backend Page');
});