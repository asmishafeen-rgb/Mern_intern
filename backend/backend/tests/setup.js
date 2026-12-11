import mongoose from "mongoose";
export const connectTestDB=async()=>{
    const mongoURI= process.env.MONGO_URI;
    if(!mongoURI){
        throw new Error ("MONGO_URI is missing");
    }
    console.log("Test databaseconnected")
}
//clear test data 
export const clearTestDB=async()=>{
    await mongoose.connection.dropDatabase();

};
//disconnect 
export const closeTestDB=async()=>{
    await mongoose .disconnect();
    console.log("Test database disconnected");
};