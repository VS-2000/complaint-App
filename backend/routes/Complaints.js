const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Complaint = require('../models/Complaint');
// Create complaint (student)
router.post('/', auth, async (req, res) => {
    try {
        const { title, description } = req.body;
        const complaint = new Complaint({
            title, description, student:
                req.user.id
        });
        await complaint.save();
        res.json(complaint);
    } catch (err) { res.status(500).send('Server error'); }
});
// Get complaints (student: own complaints; admin: all)
router.get('/', auth, async (req, res) => {
    try {
        const filter = req.user.role === 'admin' ? {} : { student: req.user.id };
        const complaints = await Complaint.find(filter).populate('student', 'nameemail').populate('assignedTo', 'name');
res.json(complaints);
    } catch (err) { res.status(500).send('Server error'); }
});
// Update status / add comment / assign - admin or owner for comment
router.put('/:id', auth, async (req, res) => {
    try {
        
        const complaint = await Complaint.findById(req.params.id);
        if (!complaint) return res.status(404).json({ msg: 'Not found' });
        // If role admin, allow status/assign
        if (req.user.role === 'admin') {
            const { status, assignedTo } = req.body;
            if (status) complaint.status = status;
            if (assignedTo) complaint.assignedTo = assignedTo;
        }
        // Add comment allowed for both
        if (req.body.comment) {
            complaint.comments.push({
                author: req.user.id, message:
                    req.body.comment
            });
        }
        await complaint.save();
        res.json(complaint);
    } catch (err) { res.status(500).send('Server error'); }
});
module.exports = router;
