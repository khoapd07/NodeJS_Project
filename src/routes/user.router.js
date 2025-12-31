const express = require('express');
const router = express.Router();

const { 
    createUserMiddleware, 
    getAllUserMiddleware,
    getUserByIDMiddleware,
    updateUserByIDMiddleware,
    deleteUserByIDMiddleware,
    getUserMiddleware
} = require("../middlewares/user.middleware");

const { 
    createUser,
    getAllUser,
    getUserById,
    updateUserById,
    deleteUserById,
    getUser
} = require("../controllers/user.controller");

router.post("/", createUserMiddleware, createUser);
router.get("/", getAllUserMiddleware, getAllUser);
router.get("/:id", getUserByIDMiddleware, getUserById);
router.put("/:id", updateUserByIDMiddleware, updateUserById);
router.delete("/:id", deleteUserByIDMiddleware, deleteUserById);

router.get('/',getUserMiddleware, getUser);

const logAPIMiddleware = (req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.originalUrl}`);
    next();
};

router.use(logAPIMiddleware);

// các route mẫu để xử lý API User
router.post('/users', (req, res) => {
    res.send('Create a new user');
});

router.get('/users', (req, res) => {
    res.send('Get all users');
});

router.get('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`Get user with ID ${userId}`);
});

router.put('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`Update user with ID ${userId}`);
});

router.delete('/users/:id', (req, res) => {
    const userId = req.params.id;
    res.send(`Delete user with ID ${userId}`);
});

// Export router như một module
module.exports = router;
