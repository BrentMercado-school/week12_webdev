const Student = require("../models/students");
const Students = require("../models/students");

exports.getStudents = async (req, res) => {
    const students = await Students.findAndCountAll();
    res.json({ result: students });
}

exports.addStudent = async (req, res) => {
    const newStudent = await Students.create(req.body);
    res.status(201).json({
        message: "Student added successfully",
        result: newStudent,
    });
}

exports.getStudentById = async (req, res) => {
    const student = await Students.findByPk(req.params.id);
    res.json({
        message: `Student with id ${req.params.id} is fetched`,
        result: student
    });
}

exports.updateStudent = async (req, res) => {
    const isUpdated = await Students.update(req.body, {
        where: {
            id: req.params.id
        }
    });

    const updateStudent = Students.findByPk(req.params.id);
    res.status(202).json({
        message: `Student with id ${req.params.id} is updated.`,
        isUpdated: Boolean(isUpdated[0]),
        result: updateStudent
    });
}

exports.deleteStudent = async (req, res) => {
    const isDeleted = await Students.destroy({
        where: {
            id: req.params.id   
        }
    });

    if (!isDeleted) throw new Error("Student not found!");
    res.status(204).json({
        message: `Student with id ${req.params.id} is deleted.`,
        result: Boolean(isDeleted)
    }).send("delete!");
}