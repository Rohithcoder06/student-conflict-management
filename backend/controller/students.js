const Student = require('../model/students');
const Conflict = require('../model/conflict');

// Add student
const addStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: 'Student created successfully',
            student
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all students
const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get one student
const getStudent = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Update student with conflict detection
const updateStudent = async (req, res) => {
    try {
        const { expectedVersion, ...data } = req.body;

        if (expectedVersion === undefined) {
            return res.status(400).json({
                message: 'expectedVersion is required'
            });
        }

        const allowedFields = [
            'name', 'department', 'year', 'marks'
        ];

        const attemptedData = {};

        for (const field of allowedFields) {
            if (data[field] !== undefined) {
                attemptedData[field] = data[field];
            }
        }

        const updatedStudent = await Student.findOneAndUpdate(
            {
                _id: req.params.id,
                version: expectedVersion
            },
            {
                $set: {
                    ...attemptedData,
                    updatedBy: req.user.id,
                    updatedAt: new Date()
                },
                $inc: { version: 1 }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (updatedStudent) {
            return res.status(200).json({
                message: 'Student updated successfully',
                student: updatedStudent
            });
        }

        const currentStudent = await Student.findById(req.params.id);

        if (!currentStudent) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        await Conflict.create({
            recordId: currentStudent._id,
            attemptedBy: req.user.id,
            expectedVersion,
            currentVersion: currentStudent.version,
            attemptedData
        });

        return res.status(409).json({
            message: 'Conflict detected. This record was updated by someone else.',
            currentVersion: currentStudent.version
        });

    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: 'Student not found'
            });
        }

        res.status(200).json({
            message: 'Student deleted successfully'
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Admin: view conflict history
const getConflicts = async (req, res) => {
    try {
        const conflicts = await Conflict.find()
            .populate('attemptedBy', 'name email')
            .populate('recordId', 'studentid name');

        res.status(200).json(conflicts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    addStudent,
    getAllStudents,
    getStudent,
    updateStudent,
    deleteStudent,
    getConflicts
};