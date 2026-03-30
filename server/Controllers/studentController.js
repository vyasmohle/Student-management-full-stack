const Student = require("../Models/Student");
const User = require("../Models/User");

// Admin: Get all students with full details
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().populate("userId", "name email age createdAt");
    res.json(students);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching students", error: err.message });
  }
};

// Admin: Update student
exports.updateStudent = async (req, res) => {
  try {
    const { course, subjects, grade, comments } = req.body;

    const updateData = { course };
    
    // Update subjects if provided
    if (subjects && Array.isArray(subjects)) {
      updateData.subjects = subjects;
      
      // Calculate total marks from all subjects
      const totalMarks = subjects.reduce((sum, subject) => {
        return sum + (subject.marks || 0);
      }, 0);
      
      updateData.result = {
        totalMarks: totalMarks,
        grade: grade || null,
        comments: comments || "",
        resultDate: new Date(),
      };
    } else if (grade !== undefined || comments !== undefined) {
      updateData.result = {};
      if (grade !== undefined) updateData.result.grade = grade;
      if (comments !== undefined) updateData.result.comments = comments;
      updateData.result.resultDate = new Date();
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    ).populate("userId", "name email age");

    if (!student) {
      return res.status(404).json({ msg: "Student not found" });
    }

    res.json(student);
  } catch (err) {
    res.status(500).json({ msg: "Error updating student", error: err.message });
  }
};

// Admin: Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    
    if (!student) {
      return res.status(404).json({ msg: "Student not found" });
    }

    res.json({ msg: "Student deleted" });
  } catch (err) {
    res.status(500).json({ msg: "Error deleting student", error: err.message });
  }
};

// Student: Get own data
exports.getMyData = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id }).populate(
      "userId",
      "name email age"
    );

    if (!student) {
      return res.status(404).json({ msg: "Student profile not found" });
    }

    res.json(student);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching data", error: err.message });
  }
};

// Admin Dashboard Analytics
exports.dashboard = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();

    const avg = await Student.aggregate([
      { $group: { _id: null, avgMarks: { $avg: "$result.totalMarks" } } },
    ]);

    const topper = await Student.find()
      .sort({ "result.totalMarks": -1 })
      .limit(1)
      .populate("userId", "name");

    res.json({
      totalStudents,
      averageMarks: avg[0]?.avgMarks || 0,
      topper: topper[0] || null,
    });
  } catch (err) {
    res.status(500).json({ msg: "Error fetching dashboard data", error: err.message });
  }
};

exports.addStudent = async (req, res) => {
  const { name, email, age, password, course, marks } = req.body;

  try {
    // Validation
    if (!name || !email || !age || !password) {
      return res.status(400).json({ msg: "Please provide all required fields" });
    }

    const bcrypt = require("bcryptjs");
    const User = require("../Models/User");

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ msg: "User with this email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      age,
      password: hashedPassword,
      role: "student",
    });

    const student = await Student.create({
      userId: user._id,
      course,
      subjects: [],
      result: {
        totalMarks: null,
        grade: null,
        comments: "",
        resultDate: null,
      },
    });

    // Populate user details before sending response
    const populatedStudent = await Student.findById(student._id).populate("userId", "name email age");

    res.json(populatedStudent);
  } catch (err) {
    res.status(500).json({ msg: "Error adding student", error: err.message });
  }
};