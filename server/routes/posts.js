const express = require('express');
const router = express.Router();
const PostController = require('../controllers/postcontroller');

router.get('/', PostController.getposts);
router.post('/', PostController.addPost); // <-- ADD THIS

module.exports = router;
