import express from 'express';
const router = express.Router();

// Dummy data for example
const users = [
  { username: 'ramu', password: '1234', role: 'villager' },
  { username: 'govAdmin', password: 'admin', role: 'government_official' }
];

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Find user
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  // In real app, create JWT token here
  res.json({
    username: user.username,
    role: user.role,
    token: 'dummy-token' // replace with JWT
  });
});

export default router;
