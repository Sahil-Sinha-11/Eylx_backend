const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

module.exports =()=> {
    const connectDB = async () => {
        try {
            await mongoose.connect(process.env.MDB);
            console.log('MongoDB connected');
        } catch (error) {
            console.log(error);
        }
    }
}
