const express = require('express');
const router = express.Router();

const {
    createContactMiddleware,
    getAllContactMiddleware,
    getContactByIdMiddleware,
    updateContactByIdMiddleware,
    deleteContactByIdMiddleware
} = require("../middlewares/contact.middleware");

const {
    createContact,
    getAllContacts,
    getContactById,
    updateContactById,
    deleteContactById
} = require("../controllers/contact.controller");

router.post("/", createContactMiddleware, createContact);
router.get("/", getAllContactMiddleware, getAllContacts);
router.get("/:id", getContactByIdMiddleware, getContactById);
router.put("/:id", updateContactByIdMiddleware, updateContactById);
router.delete("/:id", deleteContactByIdMiddleware, deleteContactById);

module.exports = router;
