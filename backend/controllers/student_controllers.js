import studentSchema from "../model/student_model.js";
import cloudinary from "../config/cloudinary.js";
import fs from "fs";

const new_student = async (req, res) => {
    try {

        const { Student_name, Hall_ticket_no, DOJ, } = req.body

        if (!Student_name || !Hall_ticket_no) {
            return res.status(400).json({ "message": "required fields are missing" })
        }

        let imageURl = "";

        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "student"
            });
            imageURl = result.secure_url

            fs.unlinkSync(req.file.path);
        }

        const student = await studentSchema.create({
            Student_name, Hall_ticket_no, DOJ, Profile_image: imageURl
        })

        res.status(200).json(student)
    }
    catch (e) {
        console.log(e)
        res.status(500).json({ message: "Internal Server Error" })
    }
}

export default new_student