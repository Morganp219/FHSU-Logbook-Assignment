import mongoose from "mongoose"

export async function connectToMongoDB() {
    const uri = process.env.URI
    if(!uri) throw new Error("URI ENV Variable is not added, please add")
        console.log("Connecting to MongoDB...");
        
    return await mongoose.connect(uri)
}