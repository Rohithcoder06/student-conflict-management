const express = require('express');
const router = express.Router();

const {
    protect,
    authorizeRoles
} = require('../middleware/authmiddleware');

const {
    addStudent,
    getAllStudents,
    getStudent,
    updateStudent,
    deleteStudent,
    getConflicts
} = require('../controller/students');

router.post('/add', protect, authorizeRoles('USER', 'ADMIN'), addStudent);
router.get('/all', protect, getAllStudents);
router.get('/admin/conflicts', protect, authorizeRoles('ADMIN'), getConflicts);
router.get('/:id', protect, getStudent);
router.patch('/update/:id', protect, updateStudent);
router.delete('/delete/:id', protect, authorizeRoles('ADMIN'), deleteStudent);

module.exports = router;