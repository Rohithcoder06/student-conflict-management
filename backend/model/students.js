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
    }

});

const students = mongoose.model('students',studentSchema);

module.exports = students;