const express = require('express');
const router = express.Router();
const UserController = require('../controllers/usercontroller');

// User routes
router.get('/', UserController.getAllUsers);
router.get('/:username', UserController.getUserByUsername);
router.post('/', UserController.addUser);
// Post routes
router.post('/:username/addpost', UserController.addPost);
router.get('/:username/post', UserController.getPostsByUsername);

module.exports = router;
