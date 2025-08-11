const User = require('../models/User');
const Post = require('../models/post');

// Create new user
exports.addUser = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const saved = await newUser.save();
    res.json(saved);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating user' });
  }
};

// Get all users
exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// Get user by username
exports.getUserByUsername = async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user);
};

// Add Post for a user
exports.addPost = async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) return res.status(404).json({ message: 'User not found' });
  const { category, title, description, images, createdAt } = req.body;
  const post = new Post({
    user: user._id,
    category,
    title,
    description,
    images,
    createdAt
  });
  const saved = await post.save();
  res.json(saved);
};

// Get all posts for a user
exports.getPostsByUsername = async (req, res) => {
  const user = await User.findOne({ username: req.params.username });
  if (!user) return res.status(404).json({ message: 'User not found' });
  const posts = await Post.find({ user: user._id });
  res.json(posts);
};
