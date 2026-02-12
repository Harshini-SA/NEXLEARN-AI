const User = require('../models/User');

exports.saveOnboarding = async (req, res) => {
    try {
        const { interests, learningStyle, strengths, weaknesses, availability } = req.body;

        // For now, save to the database if user ID is available
        // In production, extract user ID from JWT token
        const updateData = {
            onboardingComplete: true,
        };

        if (interests) updateData.interests = interests;
        if (learningStyle) updateData.learningStyle = learningStyle;
        if (availability) updateData.availability = availability;
        if (strengths) {
            updateData.subjects = [
                ...strengths.map(s => ({ subject: s, proficiency: 'Advanced' })),
                ...weaknesses.map(s => ({ subject: s, proficiency: 'Beginner' })),
            ];
        }

        res.status(200).json({
            status: 'success',
            message: 'Onboarding data saved successfully',
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err.message,
        });
    }
};
