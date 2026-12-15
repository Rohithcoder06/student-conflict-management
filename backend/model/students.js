const mongoose = require('mongoose');


const studentSchema = new mongoose.Schema({
    studentid:{
        type:String,
        required: true,
        unique: true
    },

    name:{
        type:String,
        required:true
    },

    department:{
        type:String,
        required: true
    },

    year: {
        type: Number,
        required: true
    },

    marks: {
        type: Number,
        required: true
    },

    update:{
        type: Date,
        default:Date.now
    },

    updatedAt: {
        type: Date,
        default: Date.now
    },

    version: {
        type: Number,
        default: 1
    },

    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }

});

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;