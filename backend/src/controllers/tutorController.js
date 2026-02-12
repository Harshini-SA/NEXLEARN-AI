const User = require('../models/User');

exports.getAllTutors = async (req, res) => {
    try {
        // In a real app, we might filter by 'isTutor' or specific subjects
        // For now, we'll return some mock data to demonstrate the frontend-backend connection
        const mockTutors = [
            { id: 1, name: "Sarah Chen", subjects: ["Advanced Calculus", "Physics"], rating: 4.9, avatar: "SC", style: "Visual" },
            { id: 2, name: "Marcus Thorne", subjects: ["Quantum Mechanics", "Linear Algebra"], rating: 4.8, avatar: "MT", style: "Auditory" },
            { id: 3, name: "Elena Rodriguez", subjects: ["Organic Chemistry", "Biology"], rating: 5.0, avatar: "ER", style: "Kinesthetic" },
            { id: 4, name: "David Kim", subjects: ["Data Structures", "Algorithms"], rating: 4.7, avatar: "DK", style: "Logical" },
        ];

        res.status(200).json({
            status: 'success',
            results: mockTutors.length,
            data: {
                tutors: mockTutors
            }
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err.message
        });
    }
};
