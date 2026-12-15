const mongoose = require('mongoose');

const conflictSchema = new mongoose.Schema({
    recordId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Student',
        required: true
    },
    attemptedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    expectedVersion: {
        type: Number,
        required: true
    },
    currentVersion: {
        type: Number,
        required: true
    },
    attemptedData: {
        type: mongoose.Schema.Types.Mixed,
        required: true
    },
    status: {
        type: String,
        default: 'OPEN'
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Conflict', conflictSchema);