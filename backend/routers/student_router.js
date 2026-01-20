import new_student from "../controllers/student_controllers.js";
import express from "express"
import upload from "../middleware/multer.js";

const router = express.Router();

router.post("/newstudent", upload.single("Profile_image"), new_student);

export default router