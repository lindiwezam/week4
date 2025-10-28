const express = require('express');
const router = express.Router();
const { getUsers, createUser } = require('../controllers/userController');

router.get('/', getUsers);
router.post('/', async (req, res) => {
    try {
        const post = new Post (req.body);
        await post.save();
        res.status(201).json(post);
    } catch (error) {
        res.status(400).json({ message:error.message });
    }
});

module.exports = router;