import Profile from '../models/Profile.js';
import { memoryStore, getDbStatus } from '../config/db.js';
import { sampleProfile } from '../data/seedData.js';

// @desc    Get profile information
// @route   GET /api/profile
// @access  Public
export const getProfile = async (req, res) => {
  try {
    const dbStatus = getDbStatus();

    if (dbStatus.isMongoConnected) {
      let profile = await Profile.findOne().sort({ createdAt: -1 });
      if (!profile) {
        profile = await Profile.create(sampleProfile);
      }
      return res.status(200).json({
        success: true,
        data: profile,
        dataSource: 'MongoDB',
      });
    }

    // In-memory fallback
    return res.status(200).json({
      success: true,
      data: memoryStore.profile,
      dataSource: 'In-Memory Store (Dev Mode)',
    });
  } catch (error) {
    console.error('Error fetching profile:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve profile information',
      error: error.message,
    });
  }
};

// @desc    Update profile information
// @route   PUT /api/profile
// @access  Public / Admin
export const updateProfile = async (req, res) => {
  try {
    const updateData = req.body;
    const dbStatus = getDbStatus();

    if (dbStatus.isMongoConnected) {
      let profile = await Profile.findOne().sort({ createdAt: -1 });
      if (!profile) {
        profile = await Profile.create({ ...sampleProfile, ...updateData });
      } else {
        Object.assign(profile, updateData);
        await profile.save();
      }

      return res.status(200).json({
        success: true,
        message: 'Profile updated successfully in MongoDB',
        data: profile,
      });
    }

    // In-memory update
    memoryStore.profile = {
      ...memoryStore.profile,
      ...updateData,
      updatedAt: new Date().toISOString(),
    };

    return res.status(200).json({
      success: true,
      message: 'Profile updated in In-Memory store (Dev Mode)',
      data: memoryStore.profile,
    });
  } catch (error) {
    console.error('Error updating profile:', error);
    return res.status(400).json({
      success: false,
      message: 'Failed to update profile',
      error: error.message,
    });
  }
};
