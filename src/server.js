require('dotenv').config();
const express = require('express');
const { sequelize } = require('./models');
const userRoutes = require('./routes/userRoutes');
const postRoutes = require('./routes/postRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/posts', postRoutes);

// Root Route
app.get('/', (req, res) => {
  res.json({
    message: "Welcome to the Users & Posts API!",
    endpoints: {
      users: `http://localhost:${PORT}/api/users`,
      posts: `http://localhost:${PORT}/api/posts`
    }
  });
});

// Test DB and Start Server
const startServer = async () => {
  try {
    // Authenticate with DB
    await sequelize.authenticate();
    console.log('PostgreSQL database connected successfully.');

    // Sync models (creates tables if they don't exist)
    await sequelize.sync({ alter: true });
    console.log('Database tables synchronized.');

    // Seed sample data if database is empty
    const { User, Post } = require('./models');
    const userCount = await User.count();
    if (userCount === 0) {
      console.log('Seeding sample data...');
      const sampleUser = await User.create({
        username: 'john_doe',
        email: 'john@example.com',
      });
      await Post.create({
        title: 'My First Post',
        content: 'This is some sample content for the first post.',
        userId: sampleUser.id,
      });
      await Post.create({
        title: 'Learning Sequelize',
        content: 'Sequelize makes working with PostgreSQL super easy!',
        userId: sampleUser.id,
      });
      console.log('Sample data seeded successfully.');
    }

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

startServer();
