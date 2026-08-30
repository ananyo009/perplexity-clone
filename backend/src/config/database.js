import mongoose from 'mongoose';
import { configDotenv } from 'dotenv';

configDotenv();

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log("connected to database")
    }).catch((err)=>{
        console.log("failed to connect to database");
    })
}

export default connectDB;