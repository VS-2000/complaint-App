const mongoose = require('mongoose');
const CommentSchema = new mongoose.Schema({
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    message: String,
    createdAt: { type: Date, default: Date.now }
});
const ComplaintSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    student: {
        type: mongoose.Schema.Types.ObjectId, ref: 'User', required:
            true
    },
    status: {
        type: String, enum: ['open', 'in-progress', 'resolved'], default:
            'open'
    },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    comments: [CommentSchema]
}, { timestamps: true });
module.exports = mongoose.model('Complaint', ComplaintSchema);