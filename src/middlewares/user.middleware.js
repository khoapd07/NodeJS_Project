const createUserMiddleware = (req, res, next) => {
    console.log("Create user middleware");
    next();
}

const getAllUserMiddleware = (req, res, next) => {
    console.log("Get all user middleware");
    next();
}

const getUserByIDMiddleware = (req, res, next) => {
    console.log("Get user by id middleware");
    next();
}

const updateUserByIDMiddleware = (req, res, next) => {
    console.log("Update user by id middleware");
    next();
}

const deleteUserByIDMiddleware = (req, res, next) => {
    console.log("Delete user by id middleware");
    next();
}
const getUserMiddleware = (req, res, next) => {
    console.log("get user middleware");
    next();
}

module.exports = {
    createUserMiddleware,
    getAllUserMiddleware,
    getUserByIDMiddleware,
    updateUserByIDMiddleware,
    deleteUserByIDMiddleware,
    getUserMiddleware
}
