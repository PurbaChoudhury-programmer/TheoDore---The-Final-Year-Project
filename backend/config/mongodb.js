import mongoose from "mongoose"

const connectDB = async () => {

    console.log("MONGODB_URI from env:", process.env.MONGODB_URI); // debug line

    mongoose.connection.on('connected', () => console.log("Database Connected"))

    await mongoose.connect(`${process.env.MONGODB_URI}/TheoDore`)
}

export default connectDB