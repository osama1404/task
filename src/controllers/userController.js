const { User, Post } = require('../models');

// Example: Get all users with their posts
const getUsers = async (req, res) => {
  try {
    const users = await User.findAll({
      include: [{ model: Post, as: 'posts' }]
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getUsers,
};
