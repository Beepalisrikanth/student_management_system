import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
  Student_name: {
    type: String,
    required: true,
  },
  Hall_ticket_no: {
    type: String,
    required: true,
    unique: true,
  },
  DOJ: String,
  Profile_image: String,
});

const Student = mongoose.model("Student", studentSchema);

export default Student;
