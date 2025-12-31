const createContactMiddleware = (req, res, next) => {
    console.log("Create contact middleware");
    next();
};

const getAllContactMiddleware = (req, res, next) => {
    console.log("Get all contacts middleware");
    next();
};

const getContactByIdMiddleware = (req, res, next) => {
    console.log("Get contact by ID middleware");
    next();
};

const updateContactByIdMiddleware = (req, res, next) => {
    console.log("Update contact by ID middleware");
    next();
};

const deleteContactByIdMiddleware = (req, res, next) => {
    console.log("Delete contact by ID middleware");
    next();
};

module.exports = {
    createContactMiddleware,
    getAllContactMiddleware,
    getContactByIdMiddleware,
    updateContactByIdMiddleware,
    deleteContactByIdMiddleware
};
