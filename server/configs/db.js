import mongoose from "mongoose";

const connectDB=async ()=>{
    try{
        mongoose.connection.on('connected',()=>console.log("Database Conncted"));
         await mongoose.connect(`${process.env.MONGODB_URI}/theseraphine`)
    }
    catch (error)
    {
         console.log(error.message);
    }
}
export default connectDB;