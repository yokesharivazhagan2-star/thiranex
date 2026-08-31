import ContactMessage from '../models/ContactMessage.js';
import { memoryStore, getDbStatus } from '../config/db.js';

// @desc    Submit a contact inquiry message
// @route   POST /api/contact
// @access  Public
export const submitContactMessage = async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill in all required fields: name, email, subject, and message.',
      });
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    if (message.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Message must be at least 10 characters long.',
      });
    }

    const ipAddress = req.ip || req.headers['x-forwarded-for'] || req.socket.remoteAddress || '';

    const messageData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject.trim(),
      message: message.trim(),
      ipAddress,
    };

    const dbStatus = getDbStatus();

    if (dbStatus.isMongoConnected) {
      const savedMessage = await ContactMessage.create(messageData);
      return res.status(201).json({
        success: true,
        message: 'Thank you! Your message has been received by Yokesh A (Thiranex Groups). I will get back to you shortly.',
        data: savedMessage,
        storage: 'MongoDB',
      });
    }

    // In-memory fallback
    const memMessage = {
      ...messageData,
      _id: `mem_msg_${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    memoryStore.messages.unshift(memMessage);

    return res.status(201).json({
      success: true,
      message: 'Thank you! Your message has been received by Yokesh A (Thiranex Groups). I will get back to you shortly.',
      data: memMessage,
      storage: 'In-Memory Store (Dev Mode)',
    });
  } catch (error) {
    console.error('Error submitting contact message:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while submitting your message. Please try again.',
      error: error.message,
    });
  }
};

// @desc    Get all contact inquiry messages (for admin review)
// @route   GET /api/contact
// @access  Protected / Admin (or Dev mode review)
export const getContactMessages = async (req, res) => {
  try {
    const dbStatus = getDbStatus();

    if (dbStatus.isMongoConnected) {
      const messages = await ContactMessage.find().sort({ createdAt: -1 }).limit(100);
      return res.status(200).json({
        success: true,
        count: messages.length,
        data: messages,
        dataSource: 'MongoDB',
      });
    }

    return res.status(200).json({
      success: true,
      count: memoryStore.messages.length,
      data: memoryStore.messages,
      dataSource: 'In-Memory Store (Dev Mode)',
    });
  } catch (error) {
    console.error('Error retrieving contact messages:', error);
    return res.status(500).json({
      success: false,
      message: 'Failed to retrieve messages',
      error: error.message,
    });
  }
};
