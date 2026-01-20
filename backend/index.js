import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import router from "./routers/student_router.js"
// import { v2 as cloudinary } from "cloudinary";
// import cloudinary from "./config/cloudinary.js"

dotenv.config()
const app = express();
const PORT = process.env.PORT

app.use(cors());
app.use(express.json())
app.use(express.urlencoded({ extended: true }))


const mongodb_connection = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URL);
        console.log("mongodb connected successfully");
        // res.status(200).json(conn)
    }
    catch (e) {
        console.log(e);
        // res.status(401).json({"message":"connection failed"});
    }
}

console.log("ENV CHECK", {
    PORT: process.env.PORT,
    CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
    API_KEY: process.env.CLOUDINARY_API_KEY ? "OK" : "MISSING",
    API_SECRET: process.env.CLOUDINARY_API_SECRET ? "OK" : "MISSING",
});



mongodb_connection()

app.use('/student', router)

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

